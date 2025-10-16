import React from 'react';
import { Link } from 'react-router-dom';
import { User, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { userCombos, products } from '../data/mockData';

const Combos = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Combos da Comunidade</h1>
          <p className="text-gray-600">Veja como outras pessoas estão montando suas casas</p>
        </div>

        {/* Stats Banner */}
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">
                {userCombos.length}
              </div>
              <div className="text-gray-600">Combos compartilhados</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {products.length}
              </div>
              <div className="text-gray-600">Produtos diferentes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-1">
                {userCombos.reduce((sum, combo) => sum + combo.products.length, 0)}
              </div>
              <div className="text-gray-600">Itens nos combos</div>
            </div>
          </div>
        </div>

        {/* Combos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userCombos.map((combo) => {
            const comboProducts = products.filter(p => combo.products.includes(p.id));
            return (
              <Card key={combo.id} className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <CardHeader>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {comboProducts.slice(0, 4).map((product) => (
                      <div key={product.id} className="relative group">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-24 object-cover rounded transition-transform group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded flex items-center justify-center">
                          <span className="text-white text-xs text-center px-2">{product.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <CardTitle className="text-lg">{combo.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{combo.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{combo.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{combo.createdAt}</span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                    {combo.category}
                  </Badge>
                  <div className="pt-2">
                    <p className="text-xs text-gray-500 mb-1">
                      {combo.products.length} produtos no combo
                    </p>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between items-center bg-gradient-to-r from-purple-50 to-indigo-50">
                  <div>
                    <p className="text-xs text-gray-500">Total</p>
                    <span className="text-2xl font-bold text-green-600">
                      R$ {combo.totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <Button variant="outline" className="hover:bg-white">
                    Ver combo
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Empty State for More Combos */}
        <div className="mt-12 text-center">
          <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Mais combos em breve!
            </h3>
            <p className="text-gray-600 mb-6">
              A comunidade está crescendo. Seja um dos primeiros a compartilhar seu combo!
            </p>
            <Link to="/criar-combo">
              <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
                Criar meu combo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Inspire-se e crie seu próprio combo</h2>
          <p className="text-xl text-purple-200 mb-6">
            Monte combos personalizados e compartilhe com a comunidade
          </p>
          <Link to="/criar-combo">
            <Button size="lg" className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-xl">
              COMEÇAR AGORA
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Combos;