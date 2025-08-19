"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { CheckCircle, XCircle, BookOpen, RotateCcw, ArrowRight, Trophy, Star } from "lucide-react"
import { mockCourses, type Course } from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

interface QuizResult {
  questionId: string
  selectedAnswer: number
  isCorrect: boolean
}

export default function QuizzPage() {
  const params = useParams()
  const router = useRouter()
  const courseId = params.id as string
  const [course, setCourse] = useState<Course | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [results, setResults] = useState<QuizResult[]>([])
  const [showResult, setShowResult] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    const foundCourse = mockCourses.find((c) => c.id === courseId)
    setCourse(foundCourse || null)
  }, [courseId])

  useEffect(() => {
    if (!user) {
      router.push("/auth/login")
      return
    }
  }, [user, router])

  // Timer
  useEffect(() => {
    if (quizCompleted || !course) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleQuizComplete()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [quizCompleted, course])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
  }

  const handleNextQuestion = () => {
    if (!course || selectedAnswer === null) return

    const currentQuestion = course.quiz.questions[currentQuestionIndex]
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer

    const newResult: QuizResult = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect,
    }

    setResults((prev) => [...prev, newResult])
    setShowResult(true)

    setTimeout(() => {
      if (currentQuestionIndex < course.quiz.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
        setSelectedAnswer(null)
        setShowResult(false)
      } else {
        handleQuizComplete()
      }
    }, 2000)
  }

  const handleQuizComplete = () => {
    setQuizCompleted(true)
    const score = Math.round((results.filter((r) => r.isCorrect).length / course!.quiz.questions.length) * 100)

    toast({
      title: "Quizz terminé !",
      description: `Vous avez obtenu ${score}% de bonnes réponses.`,
    })
  }

  const restartQuiz = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setResults([])
    setShowResult(false)
    setQuizCompleted(false)
    setTimeLeft(300)
  }

  const getScoreMessage = (score: number) => {
    if (score >= 90) return { message: "Excellent ! Maîtrise parfaite", color: "text-green-600", icon: Trophy }
    if (score >= 70) return { message: "Très bien ! Bonne compréhension", color: "text-blue-600", icon: Star }
    if (score >= 50) return { message: "Bien ! Continuez vos efforts", color: "text-yellow-600", icon: CheckCircle }
    return { message: "À revoir. Reprenez le cours", color: "text-red-600", icon: XCircle }
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Cours non trouvé</h1>
            <Button asChild>
              <Link href="/cours">Retour aux cours</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Connexion requise</h1>
            <Button asChild>
              <Link href="/auth/login">Se connecter</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const currentQuestion = course.quiz.questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / course.quiz.questions.length) * 100
  const score = results.length > 0 ? Math.round((results.filter((r) => r.isCorrect).length / results.length) * 100) : 0

  if (quizCompleted) {
    const finalScore = Math.round((results.filter((r) => r.isCorrect).length / course.quiz.questions.length) * 100)
    const scoreInfo = getScoreMessage(finalScore)
    const ScoreIcon = scoreInfo.icon

    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Quizz Terminé !</h1>
            <p className="text-muted-foreground">{course.title}</p>
          </div>

          <Card className="mb-8">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <ScoreIcon className={`h-16 w-16 mx-auto mb-4 ${scoreInfo.color}`} />
                <div className="text-4xl font-bold text-primary mb-2">{finalScore}%</div>
                <p className={`text-lg font-medium ${scoreInfo.color}`}>{scoreInfo.message}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{results.filter((r) => r.isCorrect).length}</div>
                  <div className="text-sm text-muted-foreground">Bonnes réponses</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">{results.filter((r) => !r.isCorrect).length}</div>
                  <div className="text-sm text-muted-foreground">Mauvaises réponses</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{course.quiz.questions.length}</div>
                  <div className="text-sm text-muted-foreground">Total questions</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={restartQuiz} variant="outline">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Refaire le quizz
                </Button>
                <Button asChild>
                  <Link href={`/cours/${course.id}`}>
                    <BookOpen className="h-4 w-4 mr-2" />
                    Revoir le cours
                  </Link>
                </Button>
                <Button asChild>
                  <Link href="/cours">
                    <ArrowRight className="h-4 w-4 mr-2" />
                    Autres cours
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Results */}
          <Card>
            <CardHeader>
              <CardTitle>Résultats détaillés</CardTitle>
              <CardDescription>Revoyez vos réponses et les explications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {course.quiz.questions.map((question, index) => {
                  const result = results[index]
                  if (!result) return null

                  return (
                    <div key={question.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-medium text-sm">
                          Question {index + 1}: {question.question}
                        </h4>
                        {result.isCorrect ? (
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                        )}
                      </div>

                      <div className="space-y-2 mb-3">
                        {question.options.map((option, optionIndex) => (
                          <div
                            key={optionIndex}
                            className={`p-2 rounded text-sm ${
                              optionIndex === question.correctAnswer
                                ? "bg-green-100 text-green-800 border border-green-200"
                                : optionIndex === result.selectedAnswer && !result.isCorrect
                                  ? "bg-red-100 text-red-800 border border-red-200"
                                  : "bg-muted"
                            }`}
                          >
                            {option}
                            {optionIndex === question.correctAnswer && (
                              <span className="ml-2 text-green-600">✓ Bonne réponse</span>
                            )}
                            {optionIndex === result.selectedAnswer && !result.isCorrect && (
                              <span className="ml-2 text-red-600">✗ Votre réponse</span>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="text-sm text-muted-foreground bg-blue-50 p-3 rounded">
                        <strong>Explication:</strong> {question.explanation}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
            <Link href="/cours" className="hover:text-primary">
              Cours
            </Link>
            <span>/</span>
            <Link href={`/cours/${course.id}`} className="hover:text-primary">
              {course.title}
            </Link>
            <span>/</span>
            <span>Quizz</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Quizz - {course.title}</h1>
          <p className="text-muted-foreground">
            Question {currentQuestionIndex + 1} sur {course.quiz.questions.length}
          </p>
        </div>

        {/* Progress and Timer */}
        <div className="mb-8 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Progression</span>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} />
          <div className="flex items-center justify-between">
            <Badge variant="outline">Temps restant: {formatTime(timeLeft)}</Badge>
            {results.length > 0 && <Badge variant="secondary">Score actuel: {score}%</Badge>}
          </div>
        </div>

        {/* Question Card */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl">Question {currentQuestionIndex + 1}</CardTitle>
            <CardDescription className="text-lg">{currentQuestion.question}</CardDescription>
          </CardHeader>
          <CardContent>
            {showResult ? (
              <div className="space-y-4">
                <div
                  className={`p-4 rounded-lg ${
                    selectedAnswer === currentQuestion.correctAnswer
                      ? "bg-green-100 border border-green-200"
                      : "bg-red-100 border border-red-200"
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    {selectedAnswer === currentQuestion.correctAnswer ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600" />
                    )}
                    <span className="font-medium">
                      {selectedAnswer === currentQuestion.correctAnswer ? "Correct !" : "Incorrect"}
                    </span>
                  </div>
                  <p className="text-sm">
                    <strong>Explication:</strong> {currentQuestion.explanation}
                  </p>
                </div>
              </div>
            ) : (
              <RadioGroup
                value={selectedAnswer?.toString()}
                onValueChange={(value) => handleAnswerSelect(Number.parseInt(value))}
              >
                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted cursor-pointer"
                    >
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                      <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            )}
          </CardContent>
        </Card>

        {/* Action Button */}
        <div className="text-center">
          {!showResult ? (
            <Button size="lg" onClick={handleNextQuestion} disabled={selectedAnswer === null}>
              {currentQuestionIndex === course.quiz.questions.length - 1 ? "Terminer le quizz" : "Question suivante"}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <div className="text-muted-foreground">
              {currentQuestionIndex === course.quiz.questions.length - 1
                ? "Calcul du score final..."
                : "Passage à la question suivante..."}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
