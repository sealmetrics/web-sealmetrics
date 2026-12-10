import type { Metadata } from "next";
import { CaseStudyIndexSignal } from "@/components/v4/CaseStudySignal";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import "@/components/v4/case-study-signal.css";
import "@/components/v4/case-index-signal.css";
import { ogImage } from "@/lib/seo/og";
export const metadata:Metadata={title:"Casos de éxito — Sealmetrics",description:"Dos grupos hoteleros y un eCommerce, con nombre, muestran lo que encontró la analítica verificada: los gaps, el cotejo con ventas reales y las decisiones.",openGraph:{title:"Casos de éxito — Sealmetrics",description:"Clientes con nombre, cifras cotejadas con ventas reales y las decisiones que cambiaron.",type:"website",images:[ogImage("/es/case-studies/")],url:"https://sealmetrics.com/es/case-studies/",siteName:"Sealmetrics",locale:"es_ES"},twitter:{card:"summary_large_image",site:"@sealmetrics",title:"Casos de éxito — Sealmetrics",description:"Clientes con nombre, cifras cotejadas con ventas reales y las decisiones que cambiaron.",images:[ogImage("/es/case-studies/")]},alternates:{canonical:"https://sealmetrics.com/es/case-studies/",languages:getAlternatesEs("/case-studies")}};
export default function Page(){return <CaseStudyIndexSignal locale="es"/>}
