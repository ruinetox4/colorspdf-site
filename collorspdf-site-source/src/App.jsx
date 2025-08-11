import React from 'react';
import './App.css';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Star, Download, Heart, Shield, CheckCircle, Users, BookOpen, Palette } from 'lucide-react';

// Importando as imagens
import coloringBook1 from './assets/tND2BbpR3D9W.jpg';
import coloringBook2 from './assets/TcUjq0h6wlUy.jpg';
import coloringBook3 from './assets/VrHx9pM6Q8Bk.jpeg';
import coloringExample1 from './assets/E7J3Ym2DoZNy.jpg';
import coloringExample2 from './assets/aDZWmrn0WRi1.jpg';
import coloringExample3 from './assets/7V7Zk5RBEbCz.jpg';
import kidsColoring1 from './assets/EeUEvp8cvejU.jpg';
import kidsColoring2 from './assets/jXxsVACi0ViJ.png';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Palette className="h-8 w-8" />
            <h1 className="text-2xl font-bold">Collorspdf.com.br</h1>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#inicio" className="hover:text-blue-200 transition-colors">Início</a>
            <a href="#livros" className="hover:text-blue-200 transition-colors">Livros</a>
            <a href="#ofertas" className="hover:text-blue-200 transition-colors">Ofertas</a>
            <a href="#faq" className="hover:text-blue-200 transition-colors">FAQ</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="py-20 px-6">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold text-gray-800 mb-6">
              Livros de Colorir em PDF para Todas as Idades
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Transforme momentos especiais com criatividade e diversão. 
              Baixe, imprima e colora quantas vezes quiser!
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Badge variant="secondary" className="text-lg py-2 px-4">
                <Download className="h-5 w-5 mr-2" />
                Download Imediato
              </Badge>
              <Badge variant="secondary" className="text-lg py-2 px-4">
                <BookOpen className="h-5 w-5 mr-2" />
                Alta Qualidade
              </Badge>
              <Badge variant="secondary" className="text-lg py-2 px-4">
                <Users className="h-5 w-5 mr-2" />
                Para Toda Família
              </Badge>
            </div>
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-xl">
              VER NOSSOS LIVROS
            </Button>
          </div>
        </div>
      </section>

      {/* Por que escolher nossos livros */}
      <section className="py-16 px-6 bg-white">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Por que escolher nossos livros?
          </h3>
          <div className="grid md:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto bg-blue-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-blue-600">Células e Grupos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Atividades interativas para engajar crianças durante reuniões</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto bg-purple-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mb-4">
                  <BookOpen className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-purple-600">Escola Dominical</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Material complementar para aulas mais dinâmicas e envolventes</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto bg-green-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mb-4">
                  <Heart className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-green-600">Devocional Familiar</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Momentos especiais de conexão com Deus em família</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto bg-orange-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mb-4">
                  <Palette className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle className="text-orange-600">Uso Pedagógico</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Ferramenta educativa que desenvolve coordenação e criatividade</p>
              </CardContent>
            </Card>
          </div>
          <div className="text-center mt-12">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
              VER NOSSOS LIVROS
            </Button>
          </div>
        </div>
      </section>

      {/* Conheça Nossos Livros */}
      <section id="livros" className="py-16 px-6 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-4">
            Conheça Nossos Livros de Colorir
          </h3>
          <p className="text-center text-gray-600 mb-12">
            Livros únicos para momentos de fé e relaxamento
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-64 overflow-hidden">
                <img 
                  src={coloringBook1} 
                  alt="Jardim Secreto - Livro de Colorir" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h4 className="font-bold text-lg mb-2">Jardim Secreto</h4>
                <p className="text-gray-600">Desenhos intrincados e detalhados para relaxamento e concentração</p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-64 overflow-hidden">
                <img 
                  src={coloringExample1} 
                  alt="Desenhos para Colorir" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h4 className="font-bold text-lg mb-2">Coleção Infantil</h4>
                <p className="text-gray-600">Desenhos divertidos e educativos para crianças de todas as idades</p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-64 overflow-hidden">
                <img 
                  src={coloringExample2} 
                  alt="Desenhos de Raposas" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h4 className="font-bold text-lg mb-2">Animais Fofos</h4>
                <p className="text-gray-600">Adoráveis desenhos de animais para despertar a criatividade</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
              VER NOSSOS LIVROS
            </Button>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-16 px-6 bg-white">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-4">
            O que nossos clientes dizem
          </h3>
          <div className="flex justify-center items-center mb-8">
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="ml-2 text-lg font-semibold">4.9/5 - 347 avaliações</span>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex items-center space-x-4">
              <img 
                src={kidsColoring1} 
                alt="Criança colorindo" 
                className="w-24 h-24 rounded-full object-cover"
              />
              <div>
                <p className="text-gray-600 italic mb-2">
                  "Meus filhos adoram! Os desenhos são lindos e de ótima qualidade para imprimir."
                </p>
                <p className="font-semibold">Ana Oliveira</p>
                <p className="text-sm text-gray-500">Mãe de 2 filhos</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <img 
                src={kidsColoring2} 
                alt="Crianças colorindo" 
                className="w-24 h-24 rounded-full object-cover"
              />
              <div>
                <p className="text-gray-600 italic mb-2">
                  "Uso na escola dominical e as crianças ficam super concentradas e felizes!"
                </p>
                <p className="font-semibold">Pastor João</p>
                <p className="text-sm text-gray-500">Igreja Batista Central</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ofertas */}
      <section id="ofertas" className="py-16 px-6 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <Badge variant="destructive" className="text-lg py-2 px-4 mb-4">
              OFERTA LIMITADA - Apenas no dia 11/08/25
            </Badge>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Escolha Sua Oferta Especial
            </h3>
            <p className="text-gray-600">
              Livros de qualidade profissional para enriquecer seus momentos de fé
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Pacote Básico */}
            <Card className="relative overflow-hidden border-2 border-yellow-300">
              <div className="absolute top-4 left-4">
                <Badge className="bg-yellow-500 text-yellow-900">
                  <Star className="h-4 w-4 mr-1" />
                  Pacote Básico
                </Badge>
              </div>
              <CardHeader className="pt-16 text-center">
                <div className="mb-4">
                  <span className="text-sm text-gray-500 line-through">R$ 47,00</span>
                  <Badge variant="secondary" className="ml-2">-79%</Badge>
                </div>
                <CardTitle className="text-4xl font-bold text-green-600 mb-2">R$ 10,00</CardTitle>
                <CardDescription>Você economiza R$ 37,00</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    <span>35 Livros de Colorir em PDF</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    <span>Temas Bíblicos Variados</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    <span>Acesso Vitalício</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    <span>Suporte por WhatsApp</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    <span>Garantia de 7 dias</span>
                  </div>
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-3">
                  QUERO O PACOTE BÁSICO
                </Button>
              </CardContent>
            </Card>

            {/* Pacote Premium */}
            <Card className="relative overflow-hidden border-2 border-orange-300 bg-gradient-to-br from-orange-50 to-yellow-50">
              <div className="absolute top-4 left-4">
                <Badge className="bg-orange-500 text-orange-900">
                  <Star className="h-4 w-4 mr-1" />
                  Pacote Premium
                </Badge>
              </div>
              <CardHeader className="pt-16 text-center">
                <div className="mb-4">
                  <span className="text-sm text-gray-500 line-through">R$ 250,00</span>
                  <Badge variant="secondary" className="ml-2">-93%</Badge>
                </div>
                <CardTitle className="text-4xl font-bold text-green-600 mb-2">R$ 17,00</CardTitle>
                <CardDescription>Você economiza R$ 233,00</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-green-100 p-3 rounded-lg mb-4">
                  <p className="text-center font-semibold text-green-800">
                    TUDO DO PACOTE BÁSICO +
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    <span>BÔNUS 1: 2 Novos livros/mês</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    <span>BÔNUS 2: Vídeos de Histórias Bíblicas</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    <span>BÔNUS 3: 15 Versículos Ilustrados</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    <span>BÔNUS 4: Calendário Bíblico Semanal</span>
                  </div>
                </div>
                <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3">
                  QUERO O PACOTE PREMIUM
                </Button>
                <p className="text-center text-sm text-gray-600">
                  +500 pessoas já escolheram este pacote
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 px-6 bg-white">
        <div className="container mx-auto max-w-3xl">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Perguntas Frequentes
          </h3>
          
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Como recebo os livros?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Após a confirmação do pagamento, você receberá um email com o link para download dos 35 livros em formato PDF. O acesso é imediato e vitalício.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Posso imprimir quantas vezes quiser?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Sim! Com o acesso vitalício, você pode imprimir quantas cópias precisar para uso pessoal, familiar ou em atividades da igreja.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Qual a faixa etária recomendada?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Os livros são adequados para crianças de 3 a 12 anos, com diferentes níveis de complexidade para cada faixa etária.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Como funciona o bônus mensal?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  No pacote Premium, você recebe 2 livros novos todo mês durante um ano, totalizando 24 livros extras com temas sazonais e especiais.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
              TIREI MINHAS DÚVIDAS, QUERO COMPRAR
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-6">
        <div className="container mx-auto text-center">
          <div className="flex justify-center items-center space-x-8 mb-8">
            <div className="flex items-center">
              <Shield className="h-6 w-6 mr-2 text-green-400" />
              <span>Garantia de 7 dias</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-6 w-6 mr-2 text-green-400" />
              <span>Pagamento Seguro</span>
            </div>
          </div>
          <p className="text-gray-400 mb-4">
            Se não ficar satisfeito, devolvemos seu dinheiro sem perguntas
          </p>
          <p className="text-gray-400">
            © 2025 Collorspdf.com.br - Todos os direitos reservados
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
