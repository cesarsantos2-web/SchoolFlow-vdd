import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import Image from "next/image"
import Link from "next/link"
const user = {
  "name": "João",
  "firstLogin": true,
  "img": '/Cesar.png'
}

export default function Page() {
  return (
    <SidebarProvider defaultOpen='false'>
      <AppSidebar alt="Initial Dashboard" />
      <SidebarInset>
        <header className="flex w-full h-16  shrink-0 items-center gap-2 border-b">
          <div className=" flex items-center gap-2 px-3 ml-10">

            <Separator
              orientation="vertical"
              className="mx-4 data-vertical:h-4 data-vertical:self-auto" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="md:block">
                  <BreadcrumbLink href="/dashboard">
                    Início
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          
           
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="h-[40vh] flex rounded-xl   items-center justify-center ">
            <div>
              <Image
              alt="boy wlaking with a celular and coffe"
                src={'/DrawKit_Vector_Illustrations_Coffe call.svg'}
                width={250}
                height={250} />
            </div>
            <div>
              {user.firstLogin ? (
                <>
                  <p>Olá, {user.name}!</p>
                  <p className="text-5xl">Estamos felizes em ter você aqui.</p>
                  <p className="text-2xl">Tudo o que você precisa para organizar sua vida escolar em um só lugar.</p>
                </>
              ) :
                (
                  <>
                    <p>Olá, {user.name}!</p>
                    <p className="text-5xl">Que bom ter você de volta</p>
                    <p className="text-2xl">Pronto para mais um dia de aprendizado?</p>
                  </>)
              }

            </div>
          </div>
          <div className="grid  auto-rows-min gap-4  md:grid-cols-3">

            <div className="aspect-video h-[44vh] max-w-3/3 rounded-xl flex flex-col items-center bg-muted/50 py-2" render={<Link href={'/'} />} >
              <p className="text-lg">Tarefas pendentes</p>
              <div>
                Aplicações Futuras
              </div>
            </div>



            <div className="aspect-video min-h-[44vh] max-w-3/3 rounded-xl flex flex-col items-center bg-muted/50 py-2" >
              <p className="text-lg">Aulas de hoje</p>
              <div>
                Aplicações Futuras
              </div>
            </div>



            <div className="aspect-video h-[44vh] max-w-3/3 rounded-xl flex flex-col items-center bg-muted/50 py-2" >
              <p className="text-lg justify-self-start">Calendário Semanal</p>
              <div className=" justify-self-center">
                Aplicações Futuras
              </div>
            </div>

          </div>

        </div>
      </SidebarInset>

    </SidebarProvider >
  );
}
