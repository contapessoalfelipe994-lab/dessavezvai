
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
// Porta do servidor backend (diferente do Vite que roda na 3000)
const PORT = process.env.PORT || 3001;
const DB_FILE = path.join(__dirname, 'database.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Middleware para garantir que todas as respostas sejam JSON
app.use((req, res, next) => {
  // Salvar o método original json
  const originalJson = res.json;
  res.json = function(data) {
    res.setHeader('Content-Type', 'application/json');
    return originalJson.call(this, data);
  };
  next();
});

// Servir arquivos estáticos do frontend em produção
// (será configurado após todas as rotas da API)

// Inicializar banco de dados se não existir
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ 
    users: [], 
    shops: [], 
    appointments: [], 
    customers: [], 
    finances: [] 
  }));
}

// Helpers para ler/escrever no arquivo
const getData = () => JSON.parse(fs.readFileSync(DB_FILE));
const saveData = (data) => fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));

// Auth Middleware (Simplificado: usa o ID do usuário como token)
const auth = (req, res, next) => {
  const db = getData();
  const token = req.headers.authorization?.split(' ')[1];
  const user = db.users.find(u => u.id === token);
  if (!user) return res.status(401).json({ message: 'Sessão inválida ou expirada.' });
  req.user = user;
  next();
};

// --- ROTAS DA API ---

// 1. Registro
app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;
  const db = getData();
  if (db.users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'Este e-mail já está cadastrado.' });
  }
  const newUser = { 
    id: 'u' + Date.now(), 
    name, 
    email, 
    password, 
    role: 'BARBER', 
    barbershopId: null, 
    commission: 0.5 
  };
  db.users.push(newUser);
  saveData(db);
  res.json({ token: newUser.id });
});

// 2. Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const db = getData();
  const user = db.users.find(u => u.email === email && u.password === password);
  if (user) {
    res.json({ token: user.id });
  } else {
    res.status(400).json({ message: 'E-mail ou senha incorretos.' });
  }
});

// 3. Sincronização de Dados (Sync)
app.get('/api/sync', auth, (req, res) => {
  const db = getData();
  const user = req.user;
  const shop = db.shops.find(s => s.id === user.barbershopId);
  const team = db.users.filter(u => u.barbershopId === user.barbershopId);
  const teamIds = team.map(t => t.id);

  res.json({
    user,
    barbershop: shop || null,
    team,
    appointments: db.appointments.filter(a => teamIds.includes(a.barberId)),
    customers: db.customers.filter(c => teamIds.includes(c.responsibleBarberId)),
    finances: db.finances.filter(f => teamIds.includes(f.barberId))
  });
});

// 4. Criar Barbearia
app.post('/api/barbershop', auth, (req, res) => {
  const db = getData();
  const shopId = 'shop_' + Date.now();
  const newShop = {
    ...req.body,
    id: shopId,
    ownerId: req.user.id,
    inviteCode: Math.random().toString(36).substring(7).toUpperCase()
  };
  db.shops.push(newShop);
  // Atualiza o usuário para ser OWNER
  const userIdx = db.users.findIndex(u => u.id === req.user.id);
  db.users[userIdx].barbershopId = shopId;
  db.users[userIdx].role = 'OWNER';
  saveData(db);
  res.json(newShop);
});

// 4.1. Atualizar Barbearia (apenas dono)
app.put('/api/barbershop', auth, (req, res) => {
  const db = getData();
  const user = req.user;
  
  if (user.role !== 'OWNER') {
    return res.status(403).json({ message: 'Apenas o dono pode atualizar os dados da barbearia.' });
  }
  
  const shopIdx = db.shops.findIndex(s => s.id === user.barbershopId);
  if (shopIdx === -1) {
    return res.status(404).json({ message: 'Barbearia não encontrada.' });
  }
  
  // Atualizar campos permitidos
  const { name, address, whatsapp, pixKey, logo } = req.body;
  if (name) db.shops[shopIdx].name = name;
  if (address) db.shops[shopIdx].address = address;
  if (whatsapp) db.shops[shopIdx].whatsapp = whatsapp;
  if (pixKey !== undefined) db.shops[shopIdx].pixKey = pixKey;
  if (logo !== undefined) db.shops[shopIdx].logo = logo;
  
  saveData(db);
  res.json(db.shops[shopIdx]);
});

// 5. Entrar em Barbearia (Join)
app.post('/api/barbershop/join', auth, (req, res) => {
  const { code } = req.body;
  const db = getData();
  const shop = db.shops.find(s => s.inviteCode === code.toUpperCase());
  if (!shop) return res.status(404).json({ message: 'Código de convite inválido.' });

  const userIdx = db.users.findIndex(u => u.id === req.user.id);
  db.users[userIdx].barbershopId = shop.id;
  db.users[userIdx].role = 'BARBER';
  saveData(db);
  res.json({ success: true });
});

// 6. ROTAS DE CLIENTES (CRUD Completo)

// 6.1. Listar todos os clientes (já filtrado por barbershop no sync)
app.get('/api/customers', auth, (req, res) => {
  const db = getData();
  const user = req.user;
  const team = db.users.filter(u => u.barbershopId === user.barbershopId);
  const teamIds = team.map(t => t.id);
  
  const customers = db.customers.filter(c => teamIds.includes(c.responsibleBarberId));
  res.json(customers);
});

// 6.2. Buscar cliente por ID
app.get('/api/customers/:id', auth, (req, res) => {
  const db = getData();
  const customer = db.customers.find(c => c.id === req.params.id);
  
  if (!customer) {
    return res.status(404).json({ message: 'Cliente não encontrado.' });
  }
  
  // Verificar se o cliente pertence à mesma barbearia
  const user = req.user;
  const team = db.users.filter(u => u.barbershopId === user.barbershopId);
  const teamIds = team.map(t => t.id);
  
  if (!teamIds.includes(customer.responsibleBarberId)) {
    return res.status(403).json({ message: 'Acesso negado.' });
  }
  
  res.json(customer);
});

// 6.3. Criar Cliente
app.post('/api/customers', auth, (req, res) => {
  const { name, phone, photo } = req.body;
  
  if (!name || !name.trim()) {
    return res.status(400).json({ message: 'Nome é obrigatório.' });
  }
  
  const db = getData();
  
  // Verificar se já existe cliente com mesmo telefone na barbearia (apenas se telefone foi fornecido)
  const user = req.user;
  const team = db.users.filter(u => u.barbershopId === user.barbershopId);
  const teamIds = team.map(t => t.id);
  
  if (phone && phone !== 'N/A' && phone.trim()) {
    const existingCustomer = db.customers.find(
      c => c.phone === phone && teamIds.includes(c.responsibleBarberId)
    );
    
    if (existingCustomer) {
      return res.status(400).json({ message: 'Já existe um cliente com este telefone.' });
    }
  }
  
  const newCustomer = {
    id: 'c' + Date.now(),
    name: name.trim(),
    phone: phone || 'N/A',
    photo: photo || null,
    responsibleBarberId: req.user.id,
    lastVisit: new Date().toISOString(),
    totalSpent: 0
  };
  
  db.customers.push(newCustomer);
  saveData(db);
  res.status(201).json(newCustomer);
});

// 6.4. Atualizar Cliente
app.put('/api/customers/:id', auth, (req, res) => {
  const db = getData();
  const customerIdx = db.customers.findIndex(c => c.id === req.params.id);
  
  if (customerIdx === -1) {
    return res.status(404).json({ message: 'Cliente não encontrado.' });
  }
  
  const customer = db.customers[customerIdx];
  
  // Verificar se o cliente pertence à mesma barbearia
  const user = req.user;
  const team = db.users.filter(u => u.barbershopId === user.barbershopId);
  const teamIds = team.map(t => t.id);
  
  if (!teamIds.includes(customer.responsibleBarberId)) {
    return res.status(403).json({ message: 'Acesso negado.' });
  }
  
  // Atualizar campos permitidos
  const { name, phone, photo } = req.body;
  if (name) db.customers[customerIdx].name = name;
  if (phone) db.customers[customerIdx].phone = phone;
  if (photo !== undefined) db.customers[customerIdx].photo = photo;
  
  saveData(db);
  res.json(db.customers[customerIdx]);
});

// 6.5. Deletar Cliente
app.delete('/api/customers/:id', auth, (req, res) => {
  const db = getData();
  const customerIdx = db.customers.findIndex(c => c.id === req.params.id);
  
  if (customerIdx === -1) {
    return res.status(404).json({ message: 'Cliente não encontrado.' });
  }
  
  const customer = db.customers[customerIdx];
  
  // Verificar se o cliente pertence à mesma barbearia
  const user = req.user;
  const team = db.users.filter(u => u.barbershopId === user.barbershopId);
  const teamIds = team.map(t => t.id);
  
  if (!teamIds.includes(customer.responsibleBarberId)) {
    return res.status(403).json({ message: 'Acesso negado.' });
  }
  
  // Verificar se há agendamentos ativos
  const activeAppointments = db.appointments.filter(
    a => a.customerId === req.params.id && a.status !== 'COMPLETED' && a.status !== 'CANCELLED'
  );
  
  if (activeAppointments.length > 0) {
    return res.status(400).json({ 
      message: 'Não é possível deletar cliente com agendamentos ativos.' 
    });
  }
  
  db.customers.splice(customerIdx, 1);
  saveData(db);
  res.json({ success: true, message: 'Cliente deletado com sucesso.' });
});

// 7. Agendamentos (com check de colisão)
app.post('/api/appointments', auth, (req, res) => {
  const db = getData();
  const { customerId, time, serviceName, price } = req.body;

  // Validações obrigatórias
  if (!customerId) {
    return res.status(400).json({ message: 'ID do cliente é obrigatório.' });
  }
  
  if (!time) {
    return res.status(400).json({ message: 'Horário é obrigatório.' });
  }
  
  if (!serviceName) {
    return res.status(400).json({ message: 'Nome do serviço é obrigatório.' });
  }
  
  if (!price || price <= 0) {
    return res.status(400).json({ message: 'Preço válido é obrigatório.' });
  }

  // Verificar se o cliente existe
  const customer = db.customers.find(c => c.id === customerId);
  if (!customer) {
    return res.status(404).json({ message: 'Cliente não encontrado.' });
  }

  // Verificar colisão de horário (apenas para agendamentos não cancelados)
  const collision = db.appointments.find(a => 
    a.customerId === customerId && 
    a.time === time && 
    a.status !== 'CANCELLED' &&
    a.status !== 'COMPLETED'
  );

  if (collision) {
    return res.status(400).json({ message: 'Este cliente já possui um agendamento para este horário.' });
  }

  const newApp = {
    id: 'a' + Date.now(),
    customerId,
    barberId: req.user.id,
    serviceName,
    price: Number(price),
    time,
    status: req.body.status || 'PENDING'
  };
  
  db.appointments.push(newApp);
  saveData(db);
  res.status(201).json(newApp);
});

// 8. Finalizar Agendamento e Gerar Financeiro
app.post('/api/appointments/:id/complete', auth, (req, res) => {
  try {
    const db = getData();
    const appIdx = db.appointments.findIndex(a => a.id === req.params.id);
    
    if (appIdx === -1) {
      console.log('Agendamento não encontrado:', req.params.id);
      return res.status(404).json({ message: 'Agendamento não encontrado.' });
    }
    
    const app = db.appointments[appIdx];
    console.log('Finalizando agendamento:', app);
    
    // Verificar se já está completo
    if (app.status === 'COMPLETED') {
      return res.status(400).json({ message: 'Agendamento já foi finalizado.' });
    }
    
    db.appointments[appIdx].status = 'COMPLETED';

    // Registrar finança
    const barber = db.users.find(u => u.id === app.barberId);
    const commission = barber?.commission || 0.5;
    const barberAmount = app.price * commission;
    const houseAmount = app.price - barberAmount;

    const finance = {
      id: 'f' + Date.now(),
      barberId: app.barberId,
      amount: app.price,
      houseAmount,
      barberAmount,
      date: new Date().toISOString(),
      description: `${app.serviceName}`
    };
    db.finances.push(finance);

    // Atualizar gasto do cliente
    const custIdx = db.customers.findIndex(c => c.id === app.customerId);
    if (custIdx !== -1) {
      db.customers[custIdx].totalSpent = (db.customers[custIdx].totalSpent || 0) + app.price;
      db.customers[custIdx].lastVisit = new Date().toISOString();
    }

    saveData(db);
    console.log('Agendamento finalizado com sucesso:', req.params.id);
    res.json({ success: true, message: 'Agendamento finalizado com sucesso!' });
  } catch (error) {
    console.error('Erro ao finalizar agendamento:', error);
    res.status(500).json({ message: 'Erro interno do servidor.' });
  }
});

// 9. Marcar Agendamento como Pago
app.post('/api/appointments/:id/pay', auth, (req, res) => {
  try {
    const db = getData();
    const appIdx = db.appointments.findIndex(a => a.id === req.params.id);
    
    if (appIdx === -1) {
      return res.status(404).json({ message: 'Agendamento não encontrado.' });
    }
    
    const app = db.appointments[appIdx];
    
    // Verificar se o agendamento pertence à mesma barbearia
    const user = req.user;
    const team = db.users.filter(u => u.barbershopId === user.barbershopId);
    const teamIds = team.map(t => t.id);
    
    if (!teamIds.includes(app.barberId)) {
      return res.status(403).json({ message: 'Acesso negado.' });
    }
    
    db.appointments[appIdx].paid = true;
    saveData(db);
    
    res.json({ success: true, message: 'Pagamento confirmado!' });
  } catch (error) {
    console.error('Erro ao marcar como pago:', error);
    res.status(500).json({ message: 'Erro interno do servidor.' });
  }
});

// 10. Atualizar Comissão
app.patch('/api/barbers/:id/commission', auth, (req, res) => {
  const { commission } = req.body;
  const db = getData();
  const barberIdx = db.users.findIndex(u => u.id === req.params.id);
  if (barberIdx === -1) return res.status(404).json({ message: 'Barbeiro não encontrado.' });

  db.users[barberIdx].commission = commission;
  saveData(db);
  res.json({ success: true });
});

// 11. Promover Barbeiro a Gerente (apenas dono)
app.post('/api/barbers/:id/promote', auth, (req, res) => {
  try {
    const db = getData();
    const user = req.user;
    
    // Apenas dono pode promover
    if (user.role !== 'OWNER') {
      return res.status(403).json({ message: 'Apenas o dono pode promover barbeiros.' });
    }
    
    const barberIdx = db.users.findIndex(u => u.id === req.params.id);
    if (barberIdx === -1) {
      return res.status(404).json({ message: 'Barbeiro não encontrado.' });
    }
    
    const barber = db.users[barberIdx];
    
    // Verificar se o barbeiro pertence à mesma barbearia
    if (barber.barbershopId !== user.barbershopId) {
      return res.status(403).json({ message: 'Barbeiro não pertence à sua barbearia.' });
    }
    
    // Promover a gerente
    db.users[barberIdx].role = 'MANAGER';
    saveData(db);
    
    res.json({ success: true, message: 'Barbeiro promovido a gerente com sucesso!' });
  } catch (error) {
    console.error('Erro ao promover barbeiro:', error);
    res.status(500).json({ message: 'Erro interno do servidor.' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor BarberPro está funcionando!' });
});

// Handler para rotas não encontradas (sempre retorna JSON)
app.use('/api/*', (req, res) => {
  res.status(404).json({ 
    error: 'Rota não encontrada',
    message: `A rota ${req.method} ${req.path} não existe.`,
    path: req.path
  });
});

// Handler de erros global (sempre retorna JSON)
app.use((err, req, res, next) => {
  console.error('Erro não tratado:', err);
  res.status(err.status || 500).json({
    error: 'Erro interno do servidor',
    message: err.message || 'Ocorreu um erro inesperado.',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Servir arquivos estáticos da pasta public (em todos os ambientes)
const publicPath = path.join(__dirname, 'public');
if (fs.existsSync(publicPath)) {
  app.use('/public', express.static(publicPath));
}

// Rota para página de instalação
app.get('/install', (req, res) => {
  const installPath = path.join(__dirname, 'public', 'install.html');
  if (fs.existsSync(installPath)) {
    res.sendFile(installPath);
  } else {
    res.status(404).send('Página de instalação não encontrada');
  }
});

// Servir arquivos estáticos do frontend em produção (DEPOIS de todas as rotas da API)
const isProduction = process.env.NODE_ENV === 'production';
if (isProduction) {
  const distPath = path.join(__dirname, 'dist');
  if (fs.existsSync(distPath)) {
    // Servir arquivos estáticos (CSS, JS, imagens, etc.)
    app.use(express.static(distPath));
    
    // Para SPA - todas as rotas não-API retornam index.html
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    console.warn('⚠️  Pasta dist não encontrada. Execute "npm run build" primeiro.');
  }
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor BarberPro rodando na porta ${PORT}`);
});
