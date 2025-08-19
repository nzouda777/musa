import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, User, Bell, Shield, Globe, Smartphone } from "lucide-react"
import Link from "next/link"
import mockData from "@/lib/mock-data.json"

export default function SettingsPage() {
  const { user } = mockData

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto py-8 px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/dashboard" className="text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground">Paramètres</h1>
            <p className="text-muted-foreground">Gérez vos préférences et paramètres de compte</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Settings Navigation */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-4">
                <nav className="space-y-2">
                  <a
                    href="#profile"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary font-medium"
                  >
                    <User className="h-4 w-4" />
                    Profil
                  </a>
                  <a
                    href="#notifications"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted/50"
                  >
                    <Bell className="h-4 w-4" />
                    Notifications
                  </a>
                  <a
                    href="#privacy"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted/50"
                  >
                    <Shield className="h-4 w-4" />
                    Confidentialité
                  </a>
                  <a
                    href="#preferences"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted/50"
                  >
                    <Globe className="h-4 w-4" />
                    Préférences
                  </a>
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Settings Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="profile" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="profile">Profil</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="privacy">Confidentialité</TabsTrigger>
                <TabsTrigger value="preferences">Préférences</TabsTrigger>
              </TabsList>

              <TabsContent value="profile" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Informations personnelles</CardTitle>
                    <CardDescription>Mettez à jour vos informations de profil</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Profile Picture */}
                    <div className="flex items-center gap-4">
                      <Avatar className="h-20 w-20">
                        <AvatarImage src="/placeholder-user.jpg" />
                        <AvatarFallback className="bg-primary/10 text-primary text-xl">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          Changer la photo
                        </Button>
                        <p className="text-sm text-muted-foreground mt-1">JPG, PNG max 2MB</p>
                      </div>
                    </div>

                    <Separator />

                    {/* Form Fields */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">Prénom</Label>
                        <Input id="firstName" defaultValue={user.name.split(" ")[0]} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Nom</Label>
                        <Input id="lastName" defaultValue={user.name.split(" ")[1]} />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" defaultValue={user.email} />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input id="phone" type="tel" placeholder="+33 6 12 34 56 78" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Localisation</Label>
                      <Input id="location" placeholder="Paris, France" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Biographie</Label>
                      <textarea
                        id="bio"
                        className="w-full min-h-[100px] px-3 py-2 border border-input bg-background rounded-md text-sm"
                        placeholder="Parlez-nous de vous..."
                      />
                    </div>

                    <Button>Sauvegarder les modifications</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Préférences de notification</CardTitle>
                    <CardDescription>Choisissez comment vous souhaitez être notifié</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Prayer Notifications */}
                    <div>
                      <h3 className="font-medium mb-4">Notifications de prière</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Rappels de prière</p>
                            <p className="text-sm text-muted-foreground">
                              Recevoir des notifications pour les horaires de prière
                            </p>
                          </div>
                          <Switch defaultChecked={user.preferences.prayerNotifications} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Adhan audio</p>
                            <p className="text-sm text-muted-foreground">Jouer l'adhan lors des notifications</p>
                          </div>
                          <Switch />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Community Notifications */}
                    <div>
                      <h3 className="font-medium mb-4">Notifications communautaires</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Nouvelles campagnes de don</p>
                            <p className="text-sm text-muted-foreground">Être informé des nouvelles campagnes</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Nouveaux cours</p>
                            <p className="text-sm text-muted-foreground">
                              Notifications pour les nouveaux cours disponibles
                            </p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Événements mosquées</p>
                            <p className="text-sm text-muted-foreground">Événements dans vos mosquées favorites</p>
                          </div>
                          <Switch />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Notification Methods */}
                    <div>
                      <h3 className="font-medium mb-4">Méthodes de notification</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Bell className="h-4 w-4" />
                            <div>
                              <p className="font-medium">Notifications push</p>
                              <p className="text-sm text-muted-foreground">Notifications dans le navigateur</p>
                            </div>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Smartphone className="h-4 w-4" />
                            <div>
                              <p className="font-medium">SMS</p>
                              <p className="text-sm text-muted-foreground">Notifications par SMS</p>
                            </div>
                          </div>
                          <Switch />
                        </div>
                      </div>
                    </div>

                    <Button>Sauvegarder les préférences</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="privacy" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Paramètres de confidentialité</CardTitle>
                    <CardDescription>Contrôlez la visibilité de vos informations</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Profil public</p>
                          <p className="text-sm text-muted-foreground">Permettre aux autres de voir votre profil</p>
                        </div>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Historique des dons</p>
                          <p className="text-sm text-muted-foreground">Afficher vos dons publiquement</p>
                        </div>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Activité des cours</p>
                          <p className="text-sm text-muted-foreground">Partager vos progrès dans les cours</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-medium mb-4">Gestion des données</h3>
                      <div className="space-y-3">
                        <Button variant="outline" className="w-full justify-start bg-transparent">
                          Télécharger mes données
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-transparent">
                          Supprimer mon compte
                        </Button>
                      </div>
                    </div>

                    <Button>Sauvegarder les paramètres</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="preferences" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Préférences générales</CardTitle>
                    <CardDescription>Personnalisez votre expérience</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Langue</Label>
                        <Select defaultValue={user.preferences.language}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fr">Français</SelectItem>
                            <SelectItem value="ar">العربية</SelectItem>
                            <SelectItem value="en">English</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Méthode de calcul des prières</Label>
                        <Select defaultValue={user.preferences.calculationMethod}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Umm al-Qura">Umm al-Qura</SelectItem>
                            <SelectItem value="ISNA">ISNA</SelectItem>
                            <SelectItem value="MWL">Muslim World League</SelectItem>
                            <SelectItem value="Egypt">Egyptian General Authority</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Fuseau horaire</Label>
                      <Select defaultValue="Europe/Paris">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Europe/Paris">Europe/Paris (GMT+1)</SelectItem>
                          <SelectItem value="Europe/London">Europe/London (GMT+0)</SelectItem>
                          <SelectItem value="America/New_York">America/New_York (GMT-5)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-medium mb-4">Préférences d'affichage</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Mode sombre</p>
                            <p className="text-sm text-muted-foreground">Utiliser le thème sombre</p>
                          </div>
                          <Switch />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Animations</p>
                            <p className="text-sm text-muted-foreground">Activer les animations de l'interface</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                      </div>
                    </div>

                    <Button>Sauvegarder les préférences</Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
