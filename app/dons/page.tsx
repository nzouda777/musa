import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Navigation } from "@/components/navigation"
import { Heart, Users, TrendingUp, Search, Filter, Calendar } from "lucide-react"
import { mockDonations } from "@/lib/mock-data"

export default function DonsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Header */}
      <section className="py-12 px-4 bg-primary/5">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <h1 className="calligraphy-text text-3xl md:text-4xl font-bold text-primary mb-4">Campagnes de Dons</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Soutenez votre communauté musulmane en contribuant aux causes qui vous tiennent à cœur. Chaque don compte
              et fait la différence.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Rechercher une campagne..." className="pl-10" />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filtres
            </Button>
          </div>
        </div>
      </section>

      {/* Donations Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockDonations.map((donation) => (
              <Card key={donation.id} className="overflow-hidden hover:shadow-lg transition-shadow !p-0">
                <div className="aspect-video bg-muted relative">
                  <img
                    src={donation.image || "/placeholder.svg"}
                    alt={donation.title}
                    className="w-full h-72 object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-primary">{donation.category}</Badge>
                  <Badge variant="secondary" className="absolute top-4 right-4">
                    <Calendar className="h-3 w-3 mr-1" />
                    {new Date(donation.endDate).toLocaleDateString("fr-FR")}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{donation.title}</CardTitle>
                  <CardDescription>{donation.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 ">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium">Objectif</span>
                        <span className="font-mono">
                          {donation.currentAmount.toLocaleString("fr-FR")} € /{" "}
                          {donation.targetAmount.toLocaleString("fr-FR")} €
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-3">
                        <div
                          className="bg-primary h-3 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min((donation.currentAmount / donation.targetAmount) * 100, 100)}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>{Math.round((donation.currentAmount / donation.targetAmount) * 100)}% atteint</span>
                        <span>
                          {donation.targetAmount - donation.currentAmount > 0
                            ? `${(donation.targetAmount - donation.currentAmount).toLocaleString("fr-FR")} € restants`
                            : "Objectif atteint !"}
                        </span>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className=" !hidden flex items-center justify-between text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {donation.donorsCount} donateurs
                      </span>
                      <span className="flex items-center">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        {Math.round((donation.currentAmount / donation.targetAmount) * 100)}%
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-2 pb-6">
                      <Button className="flex-1" asChild>
                        <Link href={`/dons/${donation.id}`}>
                          <Heart className="h-4 w-4 mr-2" />
                          Donner
                        </Link>
                      </Button>
                      <Button variant="outline" asChild>
                        <Link href={`/dons/${donation.id}`}>Détails</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Charger plus de campagnes
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-primary/5">
        <div className="container mx-auto text-center">
          <h2 className="calligraphy-text text-2xl md:text-3xl font-bold text-primary mb-4">
            Créer une Campagne de Don
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Vous représentez une mosquée ou une organisation caritative ? Créez votre propre campagne de collecte de
            fonds.
          </p>
          <Button size="lg" variant="outline">
            Proposer une Campagne
          </Button>
        </div>
      </section>
    </div>
  )
}
