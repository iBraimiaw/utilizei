import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingDown } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { products } from '../data/mockData';

const Offers = () => {
  const sortedProducts = [...products].sort((a, b) => b.discount - a.discount);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Ofertas</h1>
          <p className="text-gray-600">Os melhores preços do mercado para produtos de casa</p>
        </div>

        {/* Filter Stats */}
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <TrendingDown className="h-6 w-6 text-green-600" />
              <span className="text-lg font-semibold">
                {products.length} produtos em oferta
              </span>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Economia média</p>
              <p className="text-2xl font-bold text-green-600">
                {Math.round(products.reduce((sum, p) => sum + p.discount, 0) / products.length)}%
              </p>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <Card key={product.id} className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader className="p-0">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Badge className="absolute top-2 left-2 bg-gradient-to-r from-red-500 to-pink-600 text-white">
                    -{product.discount}%
                  </Badge>
                  <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium">
                    {product.store}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-sm font-medium mb-3 line-clamp-2 h-10">
                  {product.name}
                </CardTitle>
                <div className="space-y-2">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-2xl font-bold text-green-600">
                      R$ {product.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 line-through">
                    De R$ {product.originalPrice.toFixed(2)}
                  </div>
                  <div className="pt-2 border-t text-xs text-gray-500 space-y-1">
                    <div className="flex justify-between">
                      <span>Menor preço 90 dias:</span>
                      <span className="font-medium">R$ {product.lowestPrice90Days.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Mediana 90 dias:</span>
                      <span className="font-medium">R$ {product.medianPrice90Days.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex space-x-2">
                <Button className="flex-1 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white">
                  Ver oferta
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Pronto para montar seu combo?</h2>
          <p className="text-xl text-purple-200 mb-6">
            Selecione seus produtos favoritos e veja onde comprar pelo melhor preço
          </p>
          <Link to="/criar-combo">
            <Button size="lg" className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-xl">
              CRIAR MEU COMBO AGORA
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Offers;