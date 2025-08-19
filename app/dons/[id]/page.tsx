"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Navigation } from "@/components/navigation"
import { Heart, Calendar, MapPin, Share2, Download, CreditCard, Smartphone, ArrowLeft } from "lucide-react"
import { mockDonations } from "@/lib/mock-data"
import * as React from 'react'
 


export default function DonationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [donationAmount, setDonationAmount] = useState("")
  const [donorName, setDonorName] = useState("")
  const [donorEmail, setDonorEmail] = useState("")
  const [message, setMessage] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("stripe")
  const { id } = React.use(params)
  // Find the donation (in real app, this would be fetched from API)
  const donation = mockDonations.find((d) => d.id === id) || mockDonations[0]

  const handleDonation = () => {
    // In real app, this would process the payment
    alert(`Don de ${donationAmount}€ pour "${donation.title}" en cours de traitement...`)
  }

  const predefinedAmounts = [25, 50, 100, 250, 500]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Back Button */}
      <div className="container mx-auto px-4 py-4">
        <Button variant="ghost" asChild>
          <Link href="/dons">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux dons
          </Link>
        </Button>
      </div>

      <div className="container mx-auto px-4 pb-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Image */}
            <div className="aspect-video bg-muted rounded-lg overflow-hidden relative">
              <img
                src={donation.image || "/placeholder.svg"}
                alt={donation.title}
                className="w-full h-full object-cover"
              />
              <Badge className="absolute top-4 left-4 bg-primary">{donation.category}</Badge>
              <Button variant="secondary" size="sm" className="absolute top-4 right-4">
                <Share2 className="h-4 w-4 mr-2" />
                Partager
              </Button>
            </div>

            {/* Title and Description */}
            <div>
              <h1 className="calligraphy-text text-3xl md:text-4xl font-bold text-primary mb-4">{donation.title}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">{donation.description}</p>
            </div>

            {/* Progress Section */}
            <Card>
              <CardHeader>
                <CardTitle>Progression de la Campagne</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-lg font-semibold mb-2">
                      <span>Collecté</span>
                      <span className="text-primary">{donation.currentAmount.toLocaleString("fr-FR")} €</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-4">
                      <div
                        className="bg-primary h-4 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min((donation.currentAmount / donation.targetAmount) * 100, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground mt-2">
                      <span>Objectif : {donation.targetAmount.toLocaleString("fr-FR")} €</span>
                      <span>{Math.round((donation.currentAmount / donation.targetAmount) * 100)}% atteint</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{donation.donorsCount}</div>
                      <div className="text-sm text-muted-foreground">Donateurs</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">
                        {(donation.targetAmount - donation.currentAmount).toLocaleString("fr-FR")} €
                      </div>
                      <div className="text-sm text-muted-foreground">Restants</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">
                        {Math.ceil(
                          (new Date(donation.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">Jours restants</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Information */}
            <Card>
              <CardHeader>
                <CardTitle>À propos de cette campagne</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p>
                  Cette campagne vise à soutenir notre communauté musulmane dans un projet essentiel pour le
                  développement spirituel et social de nos membres.
                </p>
                <h3 className="text-lg font-semibold mt-6 mb-3">Objectifs du projet :</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Renforcer les liens communautaires</li>
                  <li>Offrir un espace de prière et d'apprentissage</li>
                  <li>Soutenir les familles dans le besoin</li>
                  <li>Promouvoir l'éducation islamique</li>
                </ul>
                <h3 className="text-lg font-semibold mt-6 mb-3">Impact attendu :</h3>
                <p>
                  Grâce à votre générosité, nous pourrons améliorer significativement les services offerts à notre
                  communauté et créer un environnement propice à l'épanouissement spirituel de tous.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Donation Form Sidebar */}
          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-primary" />
                  <span>Faire un Don</span>
                </CardTitle>
                <CardDescription>Soutenez cette cause qui vous tient à cœur</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Predefined Amounts */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">Montant suggéré</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {predefinedAmounts.map((amount) => (
                      <Button
                        key={amount}
                        variant={donationAmount === amount.toString() ? "default" : "outline"}
                        size="sm"
                        onClick={() => setDonationAmount(amount.toString())}
                      >
                        {amount}€
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Custom Amount */}
                <div>
                  <Label htmlFor="amount">Montant personnalisé (€)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="Entrez votre montant"
                    value={donationAmount}
                    onChange={(e) => setDonationAmount(e.target.value)}
                  />
                </div>

                {/* Donor Information */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Nom complet</Label>
                    <Input
                      id="name"
                      placeholder="Votre nom"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="votre@email.com"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Message (optionnel)</Label>
                    <Textarea
                      id="message"
                      placeholder="Laissez un message d'encouragement..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={3}
                    />
                  </div>
                </div>

                {/* Payment Methods */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">Méthode de paiement</Label>
                  <div className="space-y-2">
                    <Button
                      variant={paymentMethod === "stripe" ? "default" : "outline"}
                      size="sm"
                      className="w-full justify-start"
                      onClick={() => setPaymentMethod("stripe")}
                    >
                      <CreditCard className="h-4 w-4 mr-2" />
                      Carte bancaire (Stripe)
                    </Button>
                    <Button
                      variant={paymentMethod === "paypal" ? "default" : "outline"}
                      size="sm"
                      className="w-full justify-start"
                      onClick={() => setPaymentMethod("paypal")}
                    >
                      <CreditCard className="h-4 w-4 mr-2" />
                      PayPal
                    </Button>
                    <Button
                      variant={paymentMethod === "mobile" ? "default" : "outline"}
                      size="sm"
                      className="w-full justify-start"
                      onClick={() => setPaymentMethod("mobile")}
                    >
                      <Smartphone className="h-4 w-4 mr-2" />
                      Mobile Money
                    </Button>
                  </div>
                </div>

                {/* Donation Button */}
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleDonation}
                  disabled={!donationAmount || !donorName || !donorEmail}
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Donner {donationAmount ? `${donationAmount}€` : ""}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Vous recevrez un reçu fiscal par email après votre don.
                </p>
              </CardContent>
            </Card>

            {/* Campaign Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Informations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Fin le {new Date(donation.endDate).toLocaleDateString("fr-FR")}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>France</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Download className="h-4 w-4 text-muted-foreground" />
                  <span>Reçu fiscal automatique</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
