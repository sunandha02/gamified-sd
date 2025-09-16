
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import DashboardLayout from "../dashboard/layout"
import PageHeader from "@/components/page-header"

export default function MaterialsPage() {
  return (
    <DashboardLayout>
      <div className="container mx-auto p-4 md:p-8">
        <Card className="mb-8 bg-white/30 backdrop-blur-lg border-white/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Educational Materials</CardTitle>
            <CardDescription className="text-muted-foreground">Select a class to view the available materials.</CardDescription>
          </CardHeader>
        </Card>
        
        <Accordion type="single" collapsible className="w-full space-y-4">
          {Array.from({ length: 10 }).map((_, index) => (
            <AccordionItem key={index + 1} value={`item-${index + 1}`} className="bg-white/30 backdrop-blur-lg border-white/20 rounded-lg shadow-md">
              <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                Class {index + 1}
              </AccordionTrigger>
              <AccordionContent className="p-6 pt-0">
                <p>Placeholder for Class {index + 1} materials. Here you can find lecture notes, assignments, and other resources.</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </DashboardLayout>
  )
}
