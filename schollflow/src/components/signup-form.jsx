import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function SignupForm({
  className,
  ...props
}) {
  return (
    <form className="flex flex-col">
      <FieldGroup>
        <div className="flex flex-col  text-center">
          <h1 className="text-2xl font-bold">Crie sua conta</h1>
          <p className="text-sm text-balance text-muted-foreground">
           Preencha os dados necessários para criar sua conta 
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="name">Nome completo</FieldLabel>
          <Input
            id="name"
            type="text"
            placeholder="José Maria"
            required
            className="bg-background" />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            required
            className="bg-background" />
         
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Senha</FieldLabel>
          <Input id="password" type="password" required className="bg-background" />
          <FieldDescription>
            A senha tem que ter mais de 8 carácteres.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="confirm-password">Confirmar Senha</FieldLabel>
          <Input id="confirm-password" type="password" required className="bg-background" />
          <FieldDescription>Por favor, confirme sua senha..</FieldDescription>
        </Field>
        <Field>
          <Button type="submit">Criar Conta</Button>
        </Field>
       <Field>
          <FieldDescription className="px-6 text-center">
            Já possui uma conta? <a href="/login">Entre</a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
