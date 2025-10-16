import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingDown, Home as HomeIcon, Search, ShoppingCart, Share2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { products, userCombos, stats, howItWorksSteps } from '../data/mockData';

const Home = () => {
  const offers = products.slice(0, 4);
  const featuredCombos = userCombos;

  const getIconComponent = (iconName) => {
    const icons = {
      Home: HomeIcon,
      Search: Search,
      ShoppingCart: ShoppingCart,
      Share2: Share2
    };
    return icons[iconName] || HomeIcon;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')`,
          }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Monte combos para sua casa pelo menor preço
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-purple-100">
              Escolha cada produto e monte o combo perfeito para você.
            </p>
            <Link to="/criar-combo">
              <Button size="lg" className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                COMECE A MONTAR SEU COMBO
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <HomeIcon className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Milhares de produtos disponíveis</h3>
            <p className="text-gray-600">
              São 5.8k produtos disponíveis para escolher e novos produtos são adicionados regularmente.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingDown className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Melhores preços</h3>
            <p className="text-gray-600">
              Não somos exclusivos de nenhuma loja, agregamos os preços de várias lojas brasileiras.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Faça qualquer combinação</h3>
            <p className="text-gray-600">
              Monte seu combo do jeito que quiser. Nossa ferramenta mostra onde comprar pelo melhor preço.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <Link to="/criar-combo">
          <Button size="lg" className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg">
            Comece a montar agora
          </Button>
        </Link>
      </section>

      {/* Offers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Ofertas</h2>
          <Link to="/ofertas" className="text-green-600 hover:text-green-700 flex items-center">
            Ver mais <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((product) => (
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
                  <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs">
                    {product.store}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-sm font-medium mb-3 line-clamp-2">{product.name}</CardTitle>
                <div className="space-y-2">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-2xl font-bold text-green-600">
                      R$ {product.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    <p>Menor preço em 90 dias</p>
                    <p className="font-medium">R$ {product.lowestPrice90Days.toFixed(2)}</p>
                  </div>
                  <div className="text-xs text-gray-500">
                    <p>Mediana em 90 dias</p>
                    <p className="font-medium">R$ {product.medianPrice90Days.toFixed(2)}</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white">
                  Ver oferta
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* User Combos Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-b from-white to-slate-50">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Combos dos usuários</h2>
          <Link to="/combos" className="text-green-600 hover:text-green-700 flex items-center">
            Ver mais <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCombos.map((combo) => {
            const comboProducts = products.filter(p => combo.products.includes(p.id));
            return (
              <Card key={combo.id} className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <CardHeader>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {comboProducts.slice(0, 4).map((product) => (
                      <img
                        key={product.id}
                        src={product.image}
                        alt={product.name}
                        className="w-full h-24 object-cover rounded"
                      />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{combo.title}</CardTitle>
                  <CardDescription>{combo.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary" className="mb-2">{combo.category}</Badge>
                  <p className="text-xs text-gray-500">
                    Por {combo.author} · {combo.createdAt}
                  </p>
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-green-600">
                    R$ {combo.totalPrice.toFixed(2)}
                  </span>
                  <Button variant="outline">Ver combo</Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>

      {/* How it Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Como funciona</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {howItWorksSteps.map((step) => {
            const IconComponent = getIconComponent(step.icon);
            return (
              <div key={step.number} className="text-center">
                <div className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-lg">
                  {step.number}
                </div>
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-purple-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;