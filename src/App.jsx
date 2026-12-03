import Container from './components/ui/Container'
import Button from './components/ui/Button'
import Eyebrow from './components/ui/Eyebrow'
import SectionHeading from './components/ui/SectionHeading'

// TEMPORARY showcase for checking the shared UI components. Remove before the Navbar.
export default function App() {
  return (
    <main className="flex flex-col gap-16 py-16">
      {/* 1. Container: the dashed box should stop at 1280px and stay centred */}
      <Container>
        <div className="border border-dashed border-gray-40 p-4 text-body-m">
          Container: 1280px max, 16px side padding on mobile, 40px on tablet, 80px on desktop.
        </div>
      </Container>

      {/* 2. Buttons on the light background */}
      <Container className="flex flex-wrap items-center gap-6">
        <Button arrow>Start my diagnosis</Button>
        <Button>Outline, no arrow</Button>
        <Button href="#" arrow>Link button (an a tag)</Button>
      </Container>

      {/* 3. Light button on a dark background, as in the hero */}
      <section className="bg-gray-60 py-16">
        <Container className="flex flex-wrap items-center gap-6">
          <Button variant="light" size="lg" arrow>Shop now</Button>
          <Button variant="light" arrow>Light, default size</Button>
        </Container>
      </section>

      {/* 4. Eyebrow alone */}
      <Container>
        <Eyebrow>Our featured products</Eyebrow>
      </Container>

      {/* 5. SectionHeading: sizes and alignment */}
      <Container className="flex flex-col gap-16">
        <SectionHeading eyebrow="Our featured products" align="center">
          Facial and skincare, natural and certified organic
        </SectionHeading>

        <SectionHeading eyebrow="Try Our Service" size="h3">
          Your skin diagnosis in 3 minutes
        </SectionHeading>

        <SectionHeading eyebrow="Loyalty Program" as="h3" size="h5" align="center">
          For Happy Skin
        </SectionHeading>

        <SectionHeading as="h1" size="h1">
          Let nature take care of your body and soul
        </SectionHeading>
      </Container>
    </main>
  )
}