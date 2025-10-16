import React, { useState } from 'react';
import { Plus, Trash2, ShoppingCart, Share2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { products, categories } from '../data/mockData';
import { useToast } from '../hooks/use-toast';

const CreateCombo = () => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const { toast } = useToast();

  const handleAddProduct = (product) => {
    if (selectedProducts.find(p => p.id === product.id)) {
      toast({
        title: "Produto já adicionado",
        description: "Este produto já está no seu combo.",
        variant: "destructive"
      });
      return;
    }
    setSelectedProducts([...selectedProducts, product]);
    toast({
      title: "Produto adicionado!",
      description: `${product.name} foi adicionado ao seu combo.`
    });
  };

  const handleRemoveProduct = (productId) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== productId));
    toast({
      title: "Produto removido",
      description: "Produto removido do seu combo."
    });
  };

  const totalPrice = selectedProducts.reduce((sum, p) => sum + p.price, 0);
  const totalSavings = selectedProducts.reduce((sum, p) => sum + (p.originalPrice - p.price), 0);

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Monte seu combo</h1>
          <p className="text-gray-600">Selecione os produtos que deseja para sua casa</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Products Section */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="all" className="w-full" onValueChange={setActiveCategory}>
              <TabsList className="grid grid-cols-3 lg:grid-cols-6 mb-6">
                <TabsTrigger value="all">Todos</TabsTrigger>
                {categories.map((cat) => (
                  <TabsTrigger key={cat.id} value={cat.id}>
                    {cat.name}
                  </TabsTrigger>
                ))}
              </TabsList>
              <TabsContent value={activeCategory} className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredProducts.map((product) => (
                    <Card key={product.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="p-0">
                        <div className="relative">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-40 object-cover rounded-t-lg"
                          />
                          <Badge className="absolute top-2 left-2 bg-gradient-to-r from-red-500 to-pink-600 text-white">
                            -{product.discount}%
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="p-4">
                        <CardTitle className="text-sm font-medium mb-2 line-clamp-2">
                          {product.name}
                        </CardTitle>
                        <div className="flex items-baseline space-x-2 mb-2">
                          <span className="text-xl font-bold text-green-600">
                            R$ {product.price.toFixed(2)}
                          </span>
                          <span className="text-sm text-gray-400 line-through">
                            R$ {product.originalPrice.toFixed(2)}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">{product.store}</p>
                      </CardContent>
                      <CardFooter className="p-4 pt-0">
                        <Button
                          onClick={() => handleAddProduct(product)}
                          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                          disabled={selectedProducts.find(p => p.id === product.id)}
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          {selectedProducts.find(p => p.id === product.id) ? 'Adicionado' : 'Adicionar'}
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Combo Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <Card className="border-2 border-purple-200">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-indigo-50">
                  <CardTitle className="flex items-center">
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Seu Combo
                  </CardTitle>
                  <CardDescription>
                    {selectedProducts.length} {selectedProducts.length === 1 ? 'produto' : 'produtos'} selecionados
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-4">
                  {selectedProducts.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>Nenhum produto selecionado</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {selectedProducts.map((product) => (
                        <div key={product.id} className="flex items-center space-x-3 bg-slate-50 p-2 rounded">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 object-cover rounded"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{product.name}</p>
                            <p className="text-sm text-green-600 font-semibold">
                              R$ {product.price.toFixed(2)}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveProduct(product.id)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
                {selectedProducts.length > 0 && (
                  <CardFooter className="flex flex-col space-y-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50">
                    <div className="w-full space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal:</span>
                        <span className="font-semibold">R$ {(totalPrice + totalSavings).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-green-600">Economia:</span>
                        <span className="font-semibold text-green-600">- R$ {totalSavings.toFixed(2)}</span>
                      </div>
                      <div className="border-t pt-2 flex justify-between">
                        <span className="text-lg font-bold">Total:</span>
                        <span className="text-2xl font-bold text-green-600">
                          R$ {totalPrice.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <div className="w-full space-y-2">
                      <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
                        Ver onde comprar
                      </Button>
                      <Button variant="outline" className="w-full">
                        <Share2 className="h-4 w-4 mr-2" />
                        Compartilhar combo
                      </Button>
                    </div>
                  </CardFooter>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCombo;