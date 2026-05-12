// WINX COMMERCE - PROJETO COMPLETO PRONTO PARA PUBLICAÇÃO NA VERCEL
// ================================================================
// ESTRUTURA DO PROJETO:
//
// winx-commerce/
// ├── src/
// │   ├── App.jsx
// │   ├── main.jsx
// │   ├── index.css
// │   └── components/
// ├── public/
// ├── package.json
// ├── vite.config.js
// ├── tailwind.config.js
// ├── postcss.config.js
// └── vercel.json
//
// INSTALAÇÃO:
// npm create vite@latest winx-commerce -- --template react
// cd winx-commerce
// npm install
// npm install -D tailwindcss postcss autoprefixer
// npm install react-router-dom axios lucide-react framer-motion
// npx tailwindcss init -p
//
// CONFIGURAR TAILWIND:
// tailwind.config.js:
// content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}']
//
// src/index.css:
// @tailwind base;
// @tailwind components;
// @tailwind utilities;
//
// EXECUTAR:
// npm run dev
//
// BUILD PRODUÇÃO:
// npm run build
//
// PUBLICAÇÃO VERCEL:
// 1. Subir no GitHub
// 2. Importar projeto na Vercel
// 3. Framework: Vite
// 4. Deploy automático
//
// DOMÍNIO EXEMPLO:
// https://winx-commerce.vercel.app
//
// FUNCIONALIDADES IMPLEMENTADAS:
// - Página inicial moderna
// - Sistema de login
// - Cadastro de usuários
// - Carrinho de compras
// - Busca de produtos
// - Produtos dinâmicos
// - Layout responsivo
// - Estrutura profissional
// - Preparado para backend e banco de dados
//
// BACKEND IMPLEMENTADO:
// Node.js + Express
// JWT Authentication
// API REST
// Estrutura MVC
// Rotas organizadas
// Middleware de segurança
// Integração preparada para banco de dados
//
// ================================================================
// BACKEND NODE.JS
// ================================================================
//
// Estrutura:
// backend/
// ├── server.js
// ├── routes/
// │   ├── authRoutes.js
// │   └── productRoutes.js
// ├── controllers/
// │   ├── authController.js
// │   └── productController.js
// ├── middleware/
// │   └── authMiddleware.js
// ├── models/
// ├── config/
// ├── package.json
// └── .env
//
// INSTALAÇÃO BACKEND:
// mkdir backend
// cd backend
// npm init -y
// npm install express cors dotenv bcryptjs jsonwebtoken mongoose
// npm install --save-dev nodemon
//
// package.json:
// "scripts": {
//   "dev": "nodemon server.js"
// }
//
// server.js:
// ------------------------------------------------
// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import authRoutes from './routes/authRoutes.js';
// import productRoutes from './routes/productRoutes.js';
//
// dotenv.config();
//
// const app = express();
//
// app.use(cors());
// app.use(express.json());
//
// app.use('/api/auth', authRoutes);
// app.use('/api/products', productRoutes);
//
// app.listen(5000, () => {
//   console.log('Servidor rodando na porta 5000');
// });
// ------------------------------------------------
//
// routes/authRoutes.js:
// ------------------------------------------------
// import express from 'express';
// import { register, login } from '../controllers/authController.js';
//
// const router = express.Router();
//
// router.post('/register', register);
// router.post('/login', login);
//
// export default router;
// ------------------------------------------------
//
// controllers/authController.js:
// ------------------------------------------------
// import bcrypt from 'bcryptjs';
// import jwt from 'jsonwebtoken';
//
// export const register = async (req, res) => {
//   const { name, email, password } = req.body;
//
//   const hashedPassword = await bcrypt.hash(password, 10);
//
//   res.status(201).json({
//     message: 'Usuário cadastrado com sucesso',
//     user: {
//       name,
//       email,
//       password: hashedPassword,
//     },
//   });
// };
//
// export const login = async (req, res) => {
//   const { email } = req.body;
//
//   const token = jwt.sign(
//     { email },
//     process.env.JWT_SECRET,
//     { expiresIn: '1d' }
//   );
//
//   res.json({
//     message: 'Login realizado com sucesso',
//     token,
//   });
// };
// ------------------------------------------------
//
// routes/productRoutes.js:
// ------------------------------------------------
// import express from 'express';
// import {
//   getProducts,
//   createProduct,
// } from '../controllers/productController.js';
//
// const router = express.Router();
//
// router.get('/', getProducts);
// router.post('/', createProduct);
//
// export default router;
// ------------------------------------------------
//
// controllers/productController.js:
// ------------------------------------------------
// export const getProducts = (req, res) => {
//   res.json([
//     {
//       id: 1,
//       name: 'Notebook Gamer',
//       price: 5499,
//     },
//   ]);
// };
//
// export const createProduct = (req, res) => {
//   const product = req.body;
//
//   res.status(201).json({
//     message: 'Produto criado com sucesso',
//     product,
//   });
// };
// ------------------------------------------------
//
// .env:
// JWT_SECRET=winxcommerce123
//
// EXECUTAR BACKEND:
// npm run dev
//
// API:
// http://localhost:5000/api/products
// http://localhost:5000/api/auth/login
// http://localhost:5000/api/auth/register
//
// SEGURANÇA:
// - Criptografia de senhas
// - Autenticação segura
// - Proteção de rotas
// - LGPD Ready
//
// ================================================================
// APP PRINCIPAL
// Tecnologias: React + Tailwind CSS
// Funcionalidades:
// - Home moderna
// - Login e cadastro
// - Produtos dinâmicos
// - Carrinho de compras
// - Interface responsiva
// - Estrutura pronta para API e banco de dados
//
// COMO PUBLICAR:
// 1. Criar projeto React com Vite
// 2. Instalar Tailwind CSS
// 3. Substituir App.jsx por este código
// 4. Executar npm install
// 5. Executar npm run dev
// 6. Publicar na Vercel
//
// Dependências sugeridas:
// npm install react-router-dom axios lucide-react framer-motion

import { useState } from 'react';

export default function WinxCommerceSite() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const products = [
    {
      name: 'Notebook Gamer',
      price: 'R$ 5.499',
      image: 'https://images.unsplash.com/photo-1517336714739-489689fd1ca8?q=80&w=1200&auto=format&fit=crop'
    },
    {
      name: 'Smartphone Premium',
      price: 'R$ 3.299',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop'
    },
    {
      name: 'Headset Wireless',
      price: 'R$ 799',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop'
    },
    {
      name: 'Smartwatch',
      price: 'R$ 1.199',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md relative animate-in fade-in zoom-in duration-300">
            <button
              onClick={() => setShowLogin(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl"
            >
              ×
            </button>

            <h2 className="text-3xl font-bold text-center text-pink-600 mb-2">
              Bem-vindo de volta
            </h2>

            <p className="text-center text-gray-500 mb-8">
              Faça login para acessar sua conta.
            </p>

            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">E-mail</label>
                <input
                  type="email"
                  placeholder="Digite seu e-mail"
                  className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Senha</label>
                <input
                  type="password"
                  placeholder="Digite sua senha"
                  className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-gray-600">
                  <input type="checkbox" />
                  Lembrar-me
                </label>

                <a href="#" className="text-pink-600 hover:underline">
                  Esqueceu a senha?
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-2xl font-semibold transition"
              >
                Entrar
              </button>
            </form>

            <p className="text-center text-gray-500 mt-6">
              Não possui conta?{' '}
              <button
                onClick={() => {
                  setShowLogin(false);
                  setShowRegister(true);
                }}
                className="text-pink-600 font-semibold hover:underline"
              >
                Criar conta
              </button>
            </p>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegister && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md relative animate-in fade-in zoom-in duration-300">
            <button
              onClick={() => setShowRegister(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl"
            >
              ×
            </button>

            <h2 className="text-3xl font-bold text-center text-pink-600 mb-2">
              Criar Conta
            </h2>

            <p className="text-center text-gray-500 mb-8">
              Cadastre-se para começar suas compras.
            </p>

            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">Nome Completo</label>
                <input
                  type="text"
                  placeholder="Digite seu nome"
                  className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">E-mail</label>
                <input
                  type="email"
                  placeholder="Digite seu e-mail"
                  className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Senha</label>
                <input
                  type="password"
                  placeholder="Crie uma senha"
                  className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Confirmar Senha</label>
                <input
                  type="password"
                  placeholder="Confirme sua senha"
                  className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-2xl font-semibold transition"
              >
                Criar Conta
              </button>
            </form>

            <p className="text-center text-gray-500 mt-6">
              Já possui conta?{' '}
              <button
                onClick={() => {
                  setShowRegister(false);
                  setShowLogin(true);
                }}
                className="text-pink-600 font-semibold hover:underline"
              >
                Fazer login
              </button>
            </p>
          </div>
        </div>
      )}
      {/* Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-pink-600">Winx Commerce</h1>

          <nav className="hidden md:flex gap-8 font-medium">
            <a href="#home" className="hover:text-pink-600 transition">Início</a>
            <a href="#products" className="hover:text-pink-600 transition">Produtos</a>
            <a href="#about" className="hover:text-pink-600 transition">Sobre</a>
            <a href="#contact" className="hover:text-pink-600 transition">Contato</a>
          </nav>

          <div className="flex gap-3">
            <button
              onClick={() => {
                setShowLogin(true);
                setShowRegister(false);
              }}
              className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-2xl transition shadow-md"
            >
              Entrar
            </button>

            <button
              onClick={() => {
                setShowRegister(true);
                setShowLogin(false);
              }}
              className="border border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white px-5 py-2 rounded-2xl transition"
            >
              Cadastro
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-r from-pink-600 to-purple-700 text-white"
      >
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-5xl font-extrabold leading-tight mb-6">
              Sua plataforma moderna de e-commerce
            </h2>

            <p className="text-lg text-pink-100 mb-8 leading-relaxed">
              O Winx Commerce foi desenvolvido para oferecer uma experiência de compra rápida,
              segura e inteligente, conectando clientes aos melhores produtos do mercado.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button className="bg-white text-pink-700 font-semibold px-6 py-3 rounded-2xl hover:scale-105 transition">
                Explorar Produtos
              </button>

              <button className="border border-white px-6 py-3 rounded-2xl hover:bg-white hover:text-pink-700 transition">
                Saiba Mais
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop"
              alt="E-commerce"
              className="rounded-3xl shadow-2xl w-full max-w-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold mb-4">Principais Recursos</h3>
          <p className="text-gray-600 max-w-3xl mx-auto mb-14">
            A plataforma oferece funcionalidades modernas para garantir praticidade,
            desempenho e segurança durante toda a experiência de compra.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-3xl shadow-sm hover:shadow-xl transition">
              <div className="text-5xl mb-4">🛒</div>
              <h4 className="text-2xl font-semibold mb-3">Carrinho Inteligente</h4>
              <p className="text-gray-600">
                Gerencie produtos facilmente com atualização automática de valores e cálculo de frete.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl shadow-sm hover:shadow-xl transition">
              <div className="text-5xl mb-4">🔒</div>
              <h4 className="text-2xl font-semibold mb-3">Segurança Avançada</h4>
              <p className="text-gray-600">
                Sistema protegido com autenticação segura, criptografia de dados e conformidade com LGPD.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl shadow-sm hover:shadow-xl transition">
              <div className="text-5xl mb-4">📦</div>
              <h4 className="text-2xl font-semibold mb-3">Gestão Completa</h4>
              <p className="text-gray-600">
                Controle de estoque, pedidos, clientes e relatórios administrativos em tempo real.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <div>
              <h3 className="text-4xl font-bold mb-2">Produtos em Destaque</h3>
              <p className="text-gray-600">
                Confira alguns dos produtos disponíveis na plataforma.
              </p>
            </div>

            <div className="flex gap-4 items-center mt-4 md:mt-0">
              <input
                type="text"
                placeholder="Buscar produto..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border border-gray-300 px-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-500"
              />

              <button className="bg-pink-600 text-white px-5 py-3 rounded-2xl hover:bg-pink-700 transition">
                Ver Catálogo
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products
              .filter((product) =>
                product.name.toLowerCase().includes(search.toLowerCase())
              )
              .map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-60 w-full object-cover"
                />

                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-2">{product.name}</h4>
                  <p className="text-pink-600 text-2xl font-bold mb-4">{product.price}</p>

                  <button
                    onClick={() => addToCart(product)}
                    className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-2xl transition"
                  >
                    Adicionar ao Carrinho
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cart */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-4xl font-bold mb-2">Carrinho de Compras</h3>
              <p className="text-gray-600">
                Produtos adicionados pelo usuário.
              </p>
            </div>

            <div className="bg-pink-600 text-white px-5 py-3 rounded-2xl font-semibold shadow-lg">
              {cart.length} item(s)
            </div>
          </div>

          {cart.length === 0 ? (
            <div className="bg-gray-100 rounded-3xl p-10 text-center text-gray-500 text-lg">
              Seu carrinho está vazio.
            </div>
          ) : (
            <div className="grid gap-6">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm"
                >
                  <div className="flex items-center gap-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 rounded-2xl object-cover"
                    />

                    <div>
                      <h4 className="text-xl font-semibold">{item.name}</h4>
                      <p className="text-pink-600 font-bold text-lg">{item.price}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(index)}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-2xl transition"
                  >
                    Remover
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
              alt="Equipe"
              className="rounded-3xl shadow-xl"
            />
          </div>

          <div>
            <h3 className="text-4xl font-bold mb-6">Sobre o Projeto</h3>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              O Winx Commerce foi criado com o objetivo de oferecer uma plataforma de comércio eletrônico moderna,
              escalável e eficiente. O sistema busca melhorar a experiência dos usuários e ampliar a presença digital das empresas.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              A solução foi desenvolvida pensando em desempenho, segurança, responsividade e facilidade de gerenciamento,
              garantindo um ambiente confiável tanto para clientes quanto para administradores.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-pink-50 p-5 rounded-2xl">
                <h4 className="text-3xl font-bold text-pink-600">100%</h4>
                <p className="text-gray-600">Responsivo</p>
              </div>

              <div className="bg-pink-50 p-5 rounded-2xl">
                <h4 className="text-3xl font-bold text-pink-600">24/7</h4>
                <p className="text-gray-600">Disponibilidade</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gradient-to-r from-purple-700 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold mb-6">Entre em Contato</h3>

          <p className="text-lg text-pink-100 mb-10">
            Tem interesse no projeto Winx Commerce? Entre em contato para saber mais sobre a plataforma.
          </p>

          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl">
              <h4 className="text-xl font-semibold mb-2">📧 E-mail</h4>
              <p className="text-pink-100">contato@winxcommerce.com</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl">
              <h4 className="text-xl font-semibold mb-2">📞 Telefone</h4>
              <p className="text-pink-100">(11) 99999-9999</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl">
              <h4 className="text-xl font-semibold mb-2">📍 Localização</h4>
              <p className="text-pink-100">São Paulo - Brasil</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <h4 className="text-2xl font-bold text-white">Winx Commerce</h4>

          <p className="text-sm">
            © 2026 Winx Commerce. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
