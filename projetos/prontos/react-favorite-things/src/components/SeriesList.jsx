import emperorsgroove from '../assets/emperorsgroove.png'
import { Section, SectionTitle, Card, CardMedia, CardImage, CardBody, CardTitle, CardText } from './ui'

function SeriesList() {
  return (
    <Section id="seriesList">
      <SectionTitle>My Favorite Series</SectionTitle>
      <Card>
        <CardMedia>
          <CardImage src={emperorsgroove} alt="The Emperor's New Groove poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>The Emperor's New Groove</CardTitle>
          <CardText>
            The Emperor's New Groove is a 2000 American animated comedy produced by Walt Disney Pictures. Kuzco, a vain young emperor, is turned into a llama by his scheming advisor Yzma and is left stranded far from his palace, forced to rely on Pacha, the good-hearted peasant whose village he had just ordered demolished, to get his throne and his body back.
          </CardText>
        </CardBody>
      </Card>
    </Section>
  )
}

export default SeriesList
