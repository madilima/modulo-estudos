import bugslife from '../assets/bugslife.png'
import corpsebride from '../assets/corpsebride.png'
import emperorsgroove from '../assets/emperorsgroove.png'
import foxhound from '../assets/foxhound.png'
import monstersa from '../assets/monstersa.png'
import walle from '../assets/walle.png'
import { Section, SectionTitle, Card, CardMedia, CardImage, CardBody, CardTitle, CardText, LinkButton } from './ui'

function AnimatedList() {
  return (
    <Section id="animatedList">
      <SectionTitle>My Favorite Animated Movies</SectionTitle>
      <Card>
        <CardMedia>
          <CardImage src={emperorsgroove} alt="The Emperor's New Groove poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>The Emperor's New Groove</CardTitle>
          <CardText>
            The Emperor's New Groove is a 2000 American animated comedy produced by Walt Disney Pictures. Kuzco, a vain young emperor, is turned into a llama by his scheming advisor Yzma and is left stranded far from his palace, forced to rely on Pacha, the good-hearted peasant whose village he had just ordered demolished, to get his throne and his body back.
          </CardText>
          <LinkButton href="https://www.youtube.com/watch?v=JX6btxoFhI8" target="_blank" rel="noreferrer">Trailer</LinkButton>
        </CardBody>
      </Card>

      <Card>
        <CardMedia>
          <CardImage src={corpsebride} alt="Corpse Bride poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>Corpse Bride</CardTitle>
          <CardText>
            Corpse Bride is a 2005 stop-motion animated musical fantasy directed by Tim Burton and Mike Johnson. Rehearsing his vows alone in a forest, the nervous groom Victor slips a ring onto what turns out to be the finger of a murdered bride, and is pulled down into the Land of the Dead while his living fiancee Victoria waits for him above.
          </CardText>
          <LinkButton href="https://www.youtube.com/watch?v=EcrreL7Z98M" target="_blank" rel="noreferrer">Trailer</LinkButton>
        </CardBody>
      </Card>

      <Card>
        <CardMedia>
          <CardImage src={bugslife} alt="A Bug's Life poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>A Bug's Life</CardTitle>
          <CardText>
            A Bug's Life is a 1998 American computer-animated comedy produced by Pixar Animation Studios. Flik, an inventive misfit ant, sets out to find warriors who can free his colony from Hopper's marauding grasshoppers, and comes back instead with a troupe of out-of-work circus bugs he has mistaken for the real thing.
          </CardText>
          <LinkButton href="https://www.youtube.com/watch?v=mE35XQFxbeo" target="_blank" rel="noreferrer">Trailer</LinkButton>
        </CardBody>
      </Card>

      <Card>
        <CardMedia>
          <CardImage src={foxhound} alt="The Fox and the Hound poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>The Fox and the Hound</CardTitle>
          <CardText>
            The Fox and the Hound is a 1981 American animated drama produced by Walt Disney Pictures. Tod, an orphaned fox raised by a kind widow, and Copper, a hound puppy being trained to hunt, become inseparable friends as cubs, until adulthood and the roles their owners expect of them pull the two apart.
          </CardText>
          <LinkButton href="https://www.youtube.com/watch?v=TpnWMd8IMnk" target="_blank" rel="noreferrer">Trailer</LinkButton>
        </CardBody>
      </Card>

      <Card>
        <CardMedia>
          <CardImage src={monstersa} alt="Monsters, Inc. poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>Monsters Inc.</CardTitle>
          <CardText>
            Monsters, Inc. is a 2001 American computer-animated comedy produced by Pixar Animation Studios. In a city powered by the screams of human children, top scarer Sulley and his wisecracking assistant Mike have their careers and their world turned upside down when a little girl named Boo slips through a closet door and follows them home.
          </CardText>
          <LinkButton href="https://www.youtube.com/watch?v=CGbgaHoapFM" target="_blank" rel="noreferrer">Trailer</LinkButton>
        </CardBody>
      </Card>

      <Card>
        <CardMedia>
          <CardImage src={walle} alt="WALL-E poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>Wall - E</CardTitle>
          <CardText>
            WALL-E is a 2008 American computer-animated science fiction film produced by Pixar Animation Studios. Left behind to compact the rubbish of an abandoned Earth, a small and lonely robot falls for EVE, a sleek probe sent to look for signs of life, and follows her across the galaxy to the starliner where the last humans have been drifting for centuries.
          </CardText>
          <LinkButton href="https://www.youtube.com/watch?v=CZ1CATNbXg0" target="_blank" rel="noreferrer">Trailer</LinkButton>
        </CardBody>
      </Card>

    </Section>
  )
}

export default AnimatedList
