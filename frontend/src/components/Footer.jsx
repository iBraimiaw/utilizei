import React from 'react';
import { Home, Twitter, Facebook, Instagram, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center space-x-2 text-xl font-bold mb-4">
              <Home className="h-6 w-6" />
              <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                utilizei
              </span>
            </Link>
            <p className="text-sm text-gray-400">
              O melhor site para montar combos de produtos para casa pelo menor preço.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Navegação</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-green-400 transition">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/criar-combo" className="hover:text-green-400 transition">
                  Criar Combo
                </Link>
              </li>
              <li>
                <Link to="/ofertas" className="hover:text-green-400 transition">
                  Ofertas
                </Link>
              </li>
              <li>
                <Link to="/combos" className="hover:text-green-400 transition">
                  Combos da Comunidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-white mb-4">Suporte</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-green-400 transition">
                  Central de Ajuda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-white mb-4">Fique atualizado</h3>
            <p className="text-sm text-gray-400 mb-4">
              Não perca nossas atualizações e novidades!
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-green-400 transition">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-green-400 transition">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-green-400 transition">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-green-400 transition">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>© 2025 utilizei. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;