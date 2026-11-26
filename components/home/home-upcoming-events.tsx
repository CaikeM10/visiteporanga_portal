/* eslint-disable @next/next/no-img-element */

import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";

export function HomeUpcomingEvents() {
  return (
    <section className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Cabeçalho da seção */}
        <div className="mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
              Agenda
            </p>

            <h2 className="mt-4 font-heading text-3xl font-semibold text-foreground sm:text-4xl">
              Próximo Evento em Poranga
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              Cultura, tradição e entretenimento também fazem parte da
              experiência de conhecer Poranga. Confira o que vem por aí.
            </p>
          </div>
        </div>

        {/* Card do evento */}
        <article className="overflow-hidden rounded-[28px] border border-primary/10 bg-secondary/35 lg:flex lg:min-h-[560px]">
          {/* Imagem */}
          <div className="w-full overflow-hidden bg-muted lg:w-[45%] lg:shrink-0">
            <img
              src="/eventos/natal-de-luz-2026.png"
              alt="Cartaz oficial do Natal de Luz 2026 em Poranga, com destaque para a chegada do Papai Noel"
              className="
                block
                h-auto
                w-full
                object-cover
                sm:max-h-[560px]
                lg:h-[560px]
                lg:max-h-none
                lg:object-cover
                lg:object-center
              "
            />
          </div>

          {/* Conteúdo */}
          <div
            className="
              flex
              min-w-0
              flex-1
              flex-col
              justify-center
              p-6
              sm:p-9
              lg:w-[55%]
              lg:px-10
              lg:py-12
              xl:px-14
              xl:py-14
            "
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              05 DE DEZEMBRO
            </p>

            <h3 className="mt-4 font-heading text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Natal de Luz 2026
            </h3>

            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
              O clima natalino chega a Poranga com mais uma edição do
              tradicional Natal de Luz. A programação tem início com a chegada
              do Papai Noel, reunindo famílias e visitantes em uma noite
              especial na Praça Matriz.
            </p>

            {/* Data e horário */}
            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              {/* Data */}
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <CalendarDays
                    aria-hidden="true"
                    className="h-5 w-5 text-primary"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Data
                  </p>

                  <p className="mt-1 font-medium text-foreground">
                    <time dateTime="2026-12-05">05 de dezembro de 2026</time>
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">Sábado</p>
                </div>
              </div>

              {/* Horário */}
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Clock aria-hidden="true" className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Horário
                  </p>

                  <p className="mt-1 font-medium text-foreground">
                    A partir das 18h
                  </p>
                </div>
              </div>
            </div>

            {/* Local */}
            <div className="mt-7 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <MapPin aria-hidden="true" className="h-5 w-5 text-primary" />
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Local
                </p>

                <p className="mt-1 font-medium text-foreground">Praça Matriz</p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-9">
              <a
                href="https://maps.app.goo.gl/XrvwHxQZdAKL21LD8"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Como chegar à Praça Matriz"
                className="
                  group
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  bg-primary
                  px-7
                  py-3.5
                  font-semibold
                  text-primary-foreground
                  shadow-md
                  transition
                  hover:bg-primary/90
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-primary
                "
              >
                Como chegar
                <ArrowRight
                  aria-hidden="true"
                  className="h-5 w-5 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
                />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
