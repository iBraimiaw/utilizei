import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ChevronDown, Menu, X, Search, User } from 'lucide-react';
import { Button } from './ui/button';
import { categories } from '../data/mockData';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-xl font-bold">
            <Home className="h-6 w-6" />
            <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              utilizei
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className={`hover:text-green-400 transition ${
                isActive('/') ? 'text-green-400' : ''
              }`}
            >
              Início
            </Link>
            <Link
              to="/criar-combo"
              className={`hover:text-green-400 transition ${
                isActive('/criar-combo') ? 'text-green-400' : ''
              }`}
            >
              Criar Combo
            </Link>
            <div className="relative group">
              <button className="flex items-center space-x-1 hover:text-green-400 transition">
                <span>Produtos</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute left-0 mt-2 w-48 bg-slate-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/produtos?categoria=${cat.id}`}
                    className="block px-4 py-2 hover:bg-slate-700 first:rounded-t-lg last:rounded-b-lg transition"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              to="/ofertas"
              className={`hover:text-green-400 transition ${
                isActive('/ofertas') ? 'text-green-400' : ''
              }`}
            >
              Ofertas
            </Link>
            <Link
              to="/combos"
              className={`hover:text-green-400 transition ${
                isActive('/combos') ? 'text-green-400' : ''
              }`}
            >
              Combos da Comunidade
            </Link>
          </div>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="text-white hover:text-green-400">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="sm" className="border-slate-700 text-white hover:bg-slate-800">
              Entrar
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white">
              Cadastre-se
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700">
          <div className="px-4 py-3 space-y-3">
            <Link
              to="/"
              className="block hover:text-green-400 transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Início
            </Link>
            <Link
              to="/criar-combo"
              className="block hover:text-green-400 transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Criar Combo
            </Link>
            <Link
              to="/ofertas"
              className="block hover:text-green-400 transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Ofertas
            </Link>
            <Link
              to="/combos"
              className="block hover:text-green-400 transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Combos da Comunidade
            </Link>
            <div className="pt-3 border-t border-slate-700 space-y-2">
              <Button variant="outline" size="sm" className="w-full">
                Entrar
              </Button>
              <Button size="sm" className="w-full bg-red-500 hover:bg-red-600">
                Cadastre-se
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;