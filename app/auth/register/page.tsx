import { RegisterForm } from "@/components/auth/register-form"

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="calligraphy-text text-3xl font-bold text-primary mb-2">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</h1>
          <p className="text-muted-foreground">Communauté Musulmane</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  )
}
