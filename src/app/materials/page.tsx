
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const childMaterials = Array.from({ length: 10 }).map((_, index) => ({
  id: `class-${index + 1}`,
  title: `Class ${index + 1}: Introduction to Our Planet`,
  content: `Fun and interactive lessons about animals, plants, and recycling, designed for young learners in Class ${index + 1}.`,
}));

const adultMaterials = [
    {
        id: 'adult-topic-1',
        title: 'Sustainable Living & Reducing Your Carbon Footprint',
        content: 'Explore practical ways to adopt a more sustainable lifestyle, from reducing waste and conserving energy to making eco-friendly consumer choices. Learn how to calculate and lower your personal carbon footprint.'
    },
    {
        id: 'adult-topic-2',
        title: 'The Economics of Climate Change & Green Investments',
        content: 'Understand the economic impacts of climate change and discover the growing field of green finance and sustainable investing. Learn how to align your financial goals with environmental values.'
    },
    {
        id: 'adult-topic-3',
        title: 'Climate Policy and Global Agreements',
        content: 'A deep dive into major international climate agreements like the Paris Accord, and how national and local policies are shaping the future of energy and conservation efforts.'
    }
];

const seniorMaterials = [
    {
        id: 'senior-topic-1',
        title: 'Gardening for Biodiversity & Local Ecosystems',
        content: 'Learn how to create a garden that supports local wildlife, from planting native species to creating habitats for pollinators. A perfect way to contribute to local biodiversity from your own backyard.'
    },
    {
        id: 'senior-topic-2',
        title: 'Environmental Stewardship & Legacy: A Generational Perspective',
        content: 'Explore the concept of environmental stewardship and how you can pass on a legacy of conservation to future generations through mentorship, community involvement, and local action.'
    },
    {
        id: 'senior-topic-3',
        title: 'The Health Benefits of Nature & Eco-Therapy',
        content: 'Discover the positive effects that spending time in nature has on physical and mental well-being. This section covers the science behind eco-therapy and provides tips for connecting with the natural world.'
    }
];


export default function MaterialsPage() {
  return (
      <div className="container mx-auto p-4 md:p-8">
        <Card className="mb-8 bg-white/30 backdrop-blur-lg border-white/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Educational Materials</CardTitle>
            <CardDescription className="text-muted-foreground">Select a category to view the available materials.</CardDescription>
          </CardHeader>
        </Card>
        
        <Tabs defaultValue="child" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-white/50 backdrop-blur-lg mb-4">
                <TabsTrigger value="child">Child (Classes 1-10)</TabsTrigger>
                <TabsTrigger value="adult">Adult</TabsTrigger>
                <TabsTrigger value="more-than-45">More than 45</TabsTrigger>
            </TabsList>
            <TabsContent value="child">
                <Accordion type="single" collapsible className="w-full space-y-4">
                  {childMaterials.map((material) => (
                    <AccordionItem key={material.id} value={material.id} className="bg-white/30 backdrop-blur-lg border-white/20 rounded-lg shadow-md">
                      <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                        {material.title}
                      </AccordionTrigger>
                      <AccordionContent className="p-6 pt-0">
                        <p>{material.content}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
            </TabsContent>
            <TabsContent value="adult">
                 <Accordion type="single" collapsible className="w-full space-y-4">
                  {adultMaterials.map((material) => (
                    <AccordionItem key={material.id} value={material.id} className="bg-white/30 backdrop-blur-lg border-white/20 rounded-lg shadow-md">
                      <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline text-left">
                        {material.title}
                      </AccordionTrigger>
                      <AccordionContent className="p-6 pt-0">
                        <p>{material.content}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
            </TabsContent>
            <TabsContent value="more-than-45">
                 <Accordion type="single" collapsible className="w-full space-y-4">
                  {seniorMaterials.map((material) => (
                    <AccordionItem key={material.id} value={material.id} className="bg-white/30 backdrop-blur-lg border-white/20 rounded-lg shadow-md">
                      <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline text-left">
                        {material.title}
                      </AccordionTrigger>
                      <AccordionContent className="p-6 pt-0">
                        <p>{material.content}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
            </TabsContent>
        </Tabs>
      </div>
  )
}
