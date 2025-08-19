import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, TrendingUp, TrendingDown, Users, Eye, ArrowLeft, Download, DollarSign } from "lucide-react"
import Link from "next/link"

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto py-8 px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin" className="text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex-1">
            <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Analytics</h1>
            <p className="text-muted-foreground">Analyses détaillées de votre communauté</p>
          </div>
          <div className="flex gap-2">
            <Select defaultValue="30days">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">7 derniers jours</SelectItem>
                <SelectItem value="30days">30 derniers jours</SelectItem>
                <SelectItem value="90days">90 derniers jours</SelectItem>
                <SelectItem value="1year">1 an</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" className="bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Exporter
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Revenus totaux</p>
                  <p className="text-2xl font-bold text-primary">138,250€</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-green-600" />
                    <span className="text-xs text-green-600">+12.5%</span>
                  </div>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Utilisateurs actifs</p>
                  <p className="text-2xl font-bold text-foreground">2,450</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-green-600" />
                    <span className="text-xs text-green-600">+8.2%</span>
                  </div>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Taux d'engagement</p>
                  <p className="text-2xl font-bold text-foreground">78.5%</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingDown className="h-3 w-3 text-red-600" />
                    <span className="text-xs text-red-600">-2.1%</span>
                  </div>
                </div>
                <BarChart3 className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Contenu vues</p>
                  <p className="text-2xl font-bold text-foreground">45,230</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-green-600" />
                    <span className="text-xs text-green-600">+15.3%</span>
                  </div>
                </div>
                <Eye className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Analytics */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
            <TabsTrigger value="donations">Dons</TabsTrigger>
            <TabsTrigger value="users">Utilisateurs</TabsTrigger>
            <TabsTrigger value="content">Contenu</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Revenue Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Évolution des revenus</CardTitle>
                  <CardDescription>Dons collectés par mois</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80 bg-muted/20 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Graphique des revenus</p>
                      <p className="text-sm text-muted-foreground">Tendance croissante +12.5%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* User Growth */}
              <Card>
                <CardHeader>
                  <CardTitle>Croissance des utilisateurs</CardTitle>
                  <CardDescription>Nouveaux membres par mois</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80 bg-muted/20 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Graphique utilisateurs</p>
                      <p className="text-sm text-muted-foreground">+23 nouveaux cette semaine</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Performing Content */}
            <Card>
              <CardHeader>
                <CardTitle>Contenu le plus populaire</CardTitle>
                <CardDescription>Top 5 du contenu le plus consulté</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { title: "La Patience dans l'Épreuve", type: "Sermon", views: 1250, trend: "+15%" },
                    { title: "Apprentissage du Coran - Niveau Débutant", type: "Cours", views: 890, trend: "+8%" },
                    { title: "Construction Nouvelle Mosquée", type: "Don", views: 750, trend: "+22%" },
                    { title: "Les Droits des Parents en Islam", type: "Sermon", views: 680, trend: "+5%" },
                    { title: "Hadith et Sunnah du Prophète", type: "Cours", views: 520, trend: "+12%" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm font-semibold text-primary">
                          {index + 1}
                        </span>
                        <div>
                          <p className="font-medium">{item.title}</p>
                          <p className="text-sm text-muted-foreground">{item.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{item.views.toLocaleString()}</p>
                        <p className="text-sm text-green-600">{item.trend}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="donations" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance des campagnes</CardTitle>
                  <CardDescription>Taux de réussite par campagne</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Construction Nouvelle Mosquée", progress: 58, amount: "87,500€", goal: "150,000€" },
                      { name: "Aide Alimentaire Ramadan", progress: 75, amount: "18,750€", goal: "25,000€" },
                      { name: "École Coranique", progress: 64, amount: "32,100€", goal: "50,000€" },
                    ].map((campaign, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{campaign.name}</span>
                          <span className="text-muted-foreground">
                            {campaign.amount} / {campaign.goal}
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all"
                            style={{ width: `${campaign.progress}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{campaign.progress}% atteint</span>
                          <Badge variant="outline">{campaign.progress > 70 ? "Excellent" : "En cours"}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Donateurs par région</CardTitle>
                  <CardDescription>Répartition géographique</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { region: "Île-de-France", percentage: 45, count: 1102 },
                      { region: "Rhône-Alpes", percentage: 18, count: 441 },
                      { region: "PACA", percentage: 12, count: 294 },
                      { region: "Nord-Pas-de-Calais", percentage: 10, count: 245 },
                      { region: "Autres", percentage: 15, count: 368 },
                    ].map((region, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-primary rounded-full"></div>
                          <span className="text-sm font-medium">{region.region}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-semibold">{region.percentage}%</span>
                          <p className="text-xs text-muted-foreground">{region.count} donateurs</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Démographie des utilisateurs</CardTitle>
                  <CardDescription>Répartition par âge et genre</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { category: "18-25 ans", male: 35, female: 28 },
                      { category: "26-35 ans", male: 42, female: 38 },
                      { category: "36-45 ans", male: 28, female: 32 },
                      { category: "46-55 ans", male: 18, female: 22 },
                      { category: "55+ ans", male: 12, female: 15 },
                    ].map((demo, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{demo.category}</span>
                          <span className="text-muted-foreground">{demo.male + demo.female}%</span>
                        </div>
                        <div className="flex gap-1">
                          <div
                            className="bg-primary h-2 rounded-l-full"
                            style={{ width: `${demo.male}%` }}
                            title={`Hommes: ${demo.male}%`}
                          />
                          <div
                            className="bg-primary/60 h-2 rounded-r-full"
                            style={{ width: `${demo.female}%` }}
                            title={`Femmes: ${demo.female}%`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Activité des utilisateurs</CardTitle>
                  <CardDescription>Engagement par fonctionnalité</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { feature: "Horaires de prière", usage: 92, users: 2254 },
                      { feature: "Dons", usage: 68, users: 1666 },
                      { feature: "Cours", usage: 45, users: 1102 },
                      { feature: "Sermons", usage: 78, users: 1911 },
                      { feature: "Mosquées", usage: 56, users: 1372 },
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">{activity.feature}</p>
                          <p className="text-xs text-muted-foreground">{activity.users} utilisateurs</p>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-semibold">{activity.usage}%</span>
                          <div className="w-20 bg-muted rounded-full h-1 mt-1">
                            <div className="bg-primary h-1 rounded-full" style={{ width: `${activity.usage}%` }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance du contenu</CardTitle>
                  <CardDescription>Métriques par type de contenu</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { type: "Sermons", count: 15, views: 12450, avgRating: 4.8 },
                      { type: "Cours", count: 8, views: 8920, avgRating: 4.7 },
                      { type: "Articles", count: 23, views: 6780, avgRating: 4.5 },
                      { type: "Événements", count: 12, views: 3240, avgRating: 4.6 },
                    ].map((content, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{content.type}</p>
                          <p className="text-sm text-muted-foreground">{content.count} éléments</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{content.views.toLocaleString()}</p>
                          <div className="flex items-center gap-1">
                            <span className="text-xs text-muted-foreground">★ {content.avgRating}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tendances de recherche</CardTitle>
                  <CardDescription>Mots-clés les plus recherchés</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { keyword: "horaires prière", searches: 1250, trend: "+15%" },
                      { keyword: "cours coran", searches: 890, trend: "+8%" },
                      { keyword: "mosquée paris", searches: 750, trend: "+22%" },
                      { keyword: "hadith", searches: 680, trend: "+5%" },
                      { keyword: "ramadan", searches: 520, trend: "+12%" },
                      { keyword: "zakat", searches: 420, trend: "-3%" },
                    ].map((search, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">{search.keyword}</p>
                          <p className="text-xs text-muted-foreground">{search.searches} recherches</p>
                        </div>
                        <Badge variant={search.trend.startsWith("+") ? "default" : "secondary"}>{search.trend}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
