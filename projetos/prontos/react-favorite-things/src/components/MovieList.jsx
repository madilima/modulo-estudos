import butterfly from '../assets/butterfly.png'
import fightclub from '../assets/fightclub.png'
import finaldestination from '../assets/finaldestination.png'
import lordrings from '../assets/lordrings.png'
import silencelambs from '../assets/silencelambs.png'
import sixthsense from '../assets/sixthsense.png'
import { Section, SectionTitle, Card, CardMedia, CardImage, CardBody, CardTitle, CardText, LinkButton } from './ui'

function MovieList() {
  return (
    <Section id="movieList">
      <SectionTitle>My Favorite Movies</SectionTitle>
      <Card>
        <CardMedia>
          <CardImage src={lordrings} alt="The Lord of the Rings poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>The Lord of the Rings</CardTitle>
          <CardText>
            The Lord of the Rings is a 2001-2003 epic fantasy film trilogy directed by Peter Jackson and based on the novels by J.R.R. Tolkien. Frodo Baggins, a young hobbit, inherits a ring of terrible power and sets out with a fellowship of eight companions to destroy it in the fires of Mount Doom, the only place it can be unmade, before the dark lord Sauron reclaims it and enslaves Middle-earth.
          </CardText>
          <LinkButton href="https://www.youtube.com/watch?v=V75dMMIW2B4" target="_blank" rel="noreferrer">Trailer</LinkButton>
        </CardBody>
      </Card>

      <Card>
        <CardMedia>
          <CardImage src={fightclub} alt="Fight Club poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>Fight Club</CardTitle>
          <CardText>
            Fight Club is a 1999 American psychological thriller directed by David Fincher and starring Brad Pitt, Edward Norton and Helena Bonham Carter. An insomniac office worker, numbed by consumerism, meets the anarchic soap salesman Tyler Durden and together they start an underground fight club that grows into something far more destructive than either of them planned.
          </CardText>
          <LinkButton href="https://www.youtube.com/watch?v=BdJKm16Co6M" target="_blank" rel="noreferrer">Trailer</LinkButton>
        </CardBody>
      </Card>

      <Card>
        <CardMedia>
          <CardImage src={silencelambs} alt="The Silence of the Lambs poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>The Silence of the Lambs</CardTitle>
          <CardText>
            The Silence of the Lambs is a 1991 American psychological thriller directed by Jonathan Demme and starring Jodie Foster, Anthony Hopkins and Scott Glenn. Clarice Starling, a young FBI trainee, is sent to interview the imprisoned cannibal Dr. Hannibal Lecter in the hope that his insight will help her catch a serial killer called Buffalo Bill, but Lecter trades his help only for pieces of her past.
          </CardText>
          <LinkButton href="https://www.youtube.com/watch?v=6iB21hsprAQ" target="_blank" rel="noreferrer">Trailer</LinkButton>
        </CardBody>
      </Card>

      <Card>
        <CardMedia>
          <CardImage src={sixthsense} alt="The Sixth Sense poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>The Sixth Sense</CardTitle>
          <CardText>
            The Sixth Sense is a 1999 American supernatural thriller directed by M. Night Shyamalan and starring Bruce Willis, Haley Joel Osment and Toni Collette. Child psychologist Malcolm Crowe takes on the case of Cole Sear, a withdrawn boy who confides that he sees and speaks with the dead, and helping him forces Malcolm to confront a truth about his own life.
          </CardText>
          <LinkButton href="https://www.youtube.com/watch?v=3-ZP95NF_Wk" target="_blank" rel="noreferrer">Trailer</LinkButton>
        </CardBody>
      </Card>

      <Card>
        <CardMedia>
          <CardImage src={finaldestination} alt="Final Destination poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>Final Destination</CardTitle>
          <CardText>
            Final Destination is a 2000 American supernatural horror film directed by James Wong and starring Devon Sawa, Ali Larter and Kerr Smith. After a vivid premonition pushes Alex Browning and a handful of classmates off a doomed flight, the survivors discover that Death does not accept being cheated and begins claiming them one by one, in the exact order they were meant to die.
          </CardText>
          <LinkButton href="https://www.youtube.com/watch?v=9ag5hfs9wKM" target="_blank" rel="noreferrer">Trailer</LinkButton>
        </CardBody>
      </Card>

      <Card>
        <CardMedia>
          <CardImage src={butterfly} alt="The Butterfly Effect poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>The Butterfly Effect</CardTitle>
          <CardText>
            The Butterfly Effect is a 2004 American science fiction thriller written and directed by Eric Bress and J. Mackye Gruber, starring Ashton Kutcher and Amy Smart. Evan Treborn discovers he can travel back into the blackouts of his troubled childhood and rewrite what happened there, but every correction he makes reshapes the present in ways he never intended.
          </CardText>
          <LinkButton href="https://www.youtube.com/watch?v=kkWQLjI2rAU" target="_blank" rel="noreferrer">Trailer</LinkButton>
        </CardBody>
      </Card>

    </Section>
  )
}

export default MovieList
