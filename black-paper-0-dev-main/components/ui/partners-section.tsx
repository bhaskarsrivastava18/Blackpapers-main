"use client"

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

type Partner = {
  name: string
  logo?: string
  href?: string
}

type PartnersSectionProps = {
  partners: Partner[]
  title?: string
  className?: string
  autoPlayIfMoreThan?: number
  autoDelay?: number
  pauseOnHover?: boolean
}

export default function PartnersSection({
  partners,
  title = "Our Partners",
  className,
  autoPlayIfMoreThan = 8,
  autoDelay = 2500,
  pauseOnHover = true,
}: PartnersSectionProps) {
  return (
    <div id="our-partners" className={`scroll-mt-24 ${className ?? ""}`}>
      <Card className="card-shadow bg-card border-border relative overflow-visible">
        <CardContent className="p-8">
          <h2 className="text-3xl font-bold mb-6 text-accent text-center">
            {title}
          </h2>

          <div className="relative">
            <Carousel
              className="relative overflow-visible"
              itemsCount={partners.length}
              autoPlayIfMoreThan={autoPlayIfMoreThan}
              autoDelay={autoDelay}
              pauseOnHover={pauseOnHover}
              opts={{ align: "start" }}
            >
              <CarouselContent className="-ml-3">
                {partners.map((p, idx) => (
                  <CarouselItem
                    key={idx}
                    className="pl-3 basis-1/2 md:basis-1/3 lg:basis-1/5"
                  >
                    <PartnerTile partner={p} />
                  </CarouselItem>
                ))}
              </CarouselContent>

              {/* ✅ Arrows pulled outside the card */}
              <CarouselPrevious className="-left-6 md:-left-8 top-1/2 -translate-y-1/2 shadow-md bg-background border border-border hover:bg-accent hover:text-white" />
              <CarouselNext className="-right-6 md:-right-8 top-1/2 -translate-y-1/2 shadow-md bg-background border border-border hover:bg-accent hover:text-white" />
            </Carousel>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function PartnerTile({ partner }: { partner: Partner }) {
  const content = (
    <div className="aspect-square border border-border rounded-lg flex items-center justify-center hover:border-accent transition-colors cursor-pointer hover:bg-muted/30">
      {partner.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={partner.logo}
          alt={partner.name}
          className="max-h-12 md:max-h-16 object-contain"
        />
      ) : (
        <span className="text-muted-foreground text-sm">{partner.name}</span>
      )}
    </div>
  )

  return partner.href ? (
    <a href={partner.href} target="_blank" rel="noreferrer">
      {content}
    </a>
  ) : (
    content
  )
}
