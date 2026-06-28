import React from 'react';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Header */}
      <header className="bg-black bg-opacity-50 backdrop-blur-md border-b border-purple-500 border-opacity-20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">🌊</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Onda Mental</h1>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-300 hover:text-white transition">Home</a>
            <a href="#" className="text-gray-300 hover:text-white transition">Explore</a>
            <a href="#" className="text-gray-300 hover:text-white transition">Notificações</a>
            <a href="#" className="text-gray-300 hover:text-white transition">Perfil</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sidebar Left */}
          <aside className="md:col-span-1">
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-md rounded-lg border border-purple-500 border-opacity-20 p-6">
              <h2 className="text-xl font-bold text-white mb-4">Navegação</h2>
              <ul className="space-y-3">
                <li><a href="#" className="text-purple-400 hover:text-purple-300 transition">🏠 Timeline</a></li>
                <li><a href="#" className="text-purple-400 hover:text-purple-300 transition">🔍 Explorar</a></li>
                <li><a href="#" className="text-purple-400 hover:text-purple-300 transition">🔔 Notificações</a></li>
                <li><a href="#" className="text-purple-400 hover:text-purple-300 transition">💬 Mensagens</a></li>
                <li><a href="#" className="text-purple-400 hover:text-purple-300 transition">🤖 IA Recomendações</a></li>
              </ul>
            </div>
          </aside>

          {/* Feed Center */}
          <div className="md:col-span-1">
            {/* Composer */}
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-md rounded-lg border border-purple-500 border-opacity-20 p-6 mb-6">
              <textarea
                className="w-full bg-gray-700 text-white rounded-lg p-4 placeholder-gray-400 border border-purple-500 border-opacity-20 focus:outline-none focus:border-purple-500"
                placeholder="O que está em sua mente? 💭"
                rows={3}
              />
              <div className="flex justify-end mt-4">
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-2 px-6 rounded-lg transition">
                  Postar
                </button>
              </div>
            </div>

            {/* Posts Feed */}
            <div className="space-y-6">
              {[1, 2, 3].map((post) => (
                <div key={post} className="bg-gray-800 bg-opacity-50 backdrop-blur-md rounded-lg border border-purple-500 border-opacity-20 p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                    <div>
                      <p className="text-white font-bold">Usuário #{post}</p>
                      <p className="text-gray-400 text-sm">@usuario{post} • agora</p>
                    </div>
                  </div>
                  <p className="text-gray-100 mb-4">
                    Este é um post de exemplo na rede social Onda Mental. Aqui você pode compartilhar seus pensamentos e conectar-se com outras mentes através da IA. 🧠✨
                  </p>
                  <div className="flex justify-between text-gray-400 text-sm">
                    <button className="hover:text-purple-400 transition">❤️ Like</button>
                    <button className="hover:text-purple-400 transition">💬 Comentar</button>
                    <button className="hover:text-purple-400 transition">🔄 Compartilhar</button>
                    <button className="hover:text-purple-400 transition">⭐ Favoritar</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Right */}
          <aside className="md:col-span-1">
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-md rounded-lg border border-purple-500 border-opacity-20 p-6">
              <h2 className="text-xl font-bold text-white mb-4">🤖 Recomendações IA</h2>
              <p className="text-gray-300 text-sm mb-4">Conexões sugeridas por nossa IA:</p>
              <ul className="space-y-3">
                {[1, 2, 3].map((rec) => (
                  <li key={rec} className="flex items-center justify-between">
                    <span className="text-purple-300">Usuário Recomendado #{rec}</span>
                    <button className="bg-purple-600 hover:bg-purple-700 text-white text-xs py-1 px-3 rounded transition">
                      Seguir
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-purple-500 border-opacity-20 mt-16 py-8 bg-black bg-opacity-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400 mb-2">🌊 Onda Mental - Conectando mentes através da inteligência artificial</p>
          <p className="text-gray-500 text-sm">CEO & Criador: David Adriano Ferrari dos Santos</p>
          <p className="text-gray-600 text-xs mt-2">© 2026 Todos os direitos reservados</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
