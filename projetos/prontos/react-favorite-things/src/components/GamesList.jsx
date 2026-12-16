import eldenring from '../assets/eldenring.png'
import liesofp from '../assets/liesofp.png'
import redead from '../assets/redead.png'
import lordsofthefallen from '../assets/lordsofthefallen.png'
import wildhearts from '../assets/wildhearts.png'
import expedition33 from '../assets/expedition33.png'
import finalfantasy from '../assets/finalfantasy.png'
import needforspeed from '../assets/needforspeed.png'
import remnant2 from '../assets/remnant2.png'
import diabloimmortal from '../assets/diabloimmortal.png'
import { Section, SectionTitle, Card, CardMedia, CardImage, CardBody, CardTitle, CardText, CardActions, LinkButton, StoreButton } from './ui'

function GamesList() {
  return (
    <Section id="gamesList">
      <SectionTitle>My Favorite Games</SectionTitle>
      <Card>
        <CardMedia>
          <CardImage $round src={eldenring} alt="Elden Ring poster" />
        </CardMedia>
        <CardBody>
          <CardTitle>Elden Ring</CardTitle>
          <CardText>
            Elden Ring is a 2022 open-world action role-playing game developed by FromSoftware and published by Bandai Namco Entertainment, directed by Hidetaka Miyazaki with worldbuilding by George R. R. Martin. You play a Tarnished, an exile called back to the Lands Between after the Elden Ring is shattered, hunting the demigod children of Queen Marika who hold its scattered shards and the claim to become Elden Lord.
          </CardText>
          <CardActions>
            <LinkButton href="https://www.youtube.com/watch?v=qqiC88f9ogU" target="_blank" rel="noreferrer">Trailer</LinkButton>
            <StoreButton store="playstation" href="https://store.playstation.com/concept/10000333" />
            <StoreButton store="xbox" href="https://www.xbox.com/games/store/elden-ring/9P3J32CTXLRZ" />
            <StoreButton store="steam" href="https://store.steampowered.com/app/1245620" />
          </CardActions>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <CardTitle>Lies of P</CardTitle>
          <CardText>
            Lies of P is a 2023 souls-like action role-playing game developed by Round8 Studio and published by Neowiz. It retells Pinocchio in Krat, a Belle Epoque city where the mechanical puppets built to serve the citizens have turned on them. You play P, a puppet searching the ruined streets for his creator Geppetto, and the lies you choose to tell make him a little more human and steer which ending you reach.
          </CardText>
          <CardActions>
            <LinkButton href="https://www.youtube.com/watch?v=kXZoKdr-xeo" target="_blank" rel="noreferrer">Trailer</LinkButton>
            <StoreButton store="playstation" href="https://store.playstation.com/concept/10006052" />
            <StoreButton store="xbox" href="https://www.xbox.com/games/store/lies-of-p/9PCM4CMTPPGC" />
            <StoreButton store="steam" href="https://store.steampowered.com/app/1627720" />
          </CardActions>
        </CardBody>
        <CardMedia>
          <CardImage $round src={liesofp} alt="Lies of P cover art" />
        </CardMedia>
      </Card>

      <Card>
        <CardMedia>
          <CardImage $round src={redead} alt="Red Dead Redemption 2 cover art" />
        </CardMedia>
        <CardBody>
          <CardTitle>Red Dead Redemption 2</CardTitle>
          <CardText>
            Red Dead Redemption 2 is a 2018 open-world western developed and published by Rockstar Games. Set in 1899, as the frontier closes and lawmen hunt down the last outlaw gangs, it follows Arthur Morgan, senior enforcer of the Van der Linde gang, whose loyalty to the man who raised him is tested after a botched robbery in Blackwater sends them running and slowly tears the gang apart.
          </CardText>
          <CardActions>
            <LinkButton href="https://www.youtube.com/watch?v=eaW0tYpxyp0" target="_blank" rel="noreferrer">Trailer</LinkButton>
            <StoreButton store="playstation" href="https://store.playstation.com/concept/209441" />
            <StoreButton store="xbox" href="https://www.xbox.com/games/store/red-dead-redemption-2/9N2ZDN7NWQKV" />
            <StoreButton store="steam" href="https://store.steampowered.com/app/1174180" />
          </CardActions>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <CardTitle>Lords of the Fallen</CardTitle>
          <CardText>
            Lords of the Fallen is a 2023 action role-playing game developed by Hexworks and published by CI Games, a reboot of the 2014 original. As a Dark Crusader raised from the dead to stop the demon god Adyr from returning, you carry a lantern that reveals Umbral, the decaying realm of the dead laid over the world of the living, and lets you cross between the two at will.
          </CardText>
          <CardActions>
            <LinkButton href="https://www.youtube.com/watch?v=yI9ID7BLqqw" target="_blank" rel="noreferrer">Trailer</LinkButton>
            <StoreButton store="playstation" href="https://store.playstation.com/concept/10002848" />
            <StoreButton store="xbox" href="https://www.xbox.com/games/store/lords-of-the-fallen/9N3CJZ3HFHTF" />
            <StoreButton store="steam" href="https://store.steampowered.com/app/1501750" />
          </CardActions>
        </CardBody>
        <CardMedia>
          <CardImage $round src={lordsofthefallen} alt="Lords of the Fallen cover art" />
        </CardMedia>
      </Card>

      <Card>
        <CardMedia>
          <CardImage $round src={wildhearts} alt="Wild Hearts cover art" />
        </CardMedia>
        <CardBody>
          <CardTitle>Wild Hearts</CardTitle>
          <CardText>
            Wild Hearts is a 2023 hunting action game developed by Omega Force and published by Electronic Arts. In Azuma, a land inspired by feudal Japan, nature has produced Kemono, enormous beasts fused with the elements. You hunt them using Karakuri, an ancient buildable technology that lets you throw up walls, springs and gliders in the middle of a fight to turn a losing hunt around.
          </CardText>
          <CardActions>
            <LinkButton href="https://www.youtube.com/watch?v=CKJW0P6DVGM" target="_blank" rel="noreferrer">Trailer</LinkButton>
            <StoreButton store="playstation" href="https://store.playstation.com/concept/10005161" />
            <StoreButton store="xbox" href="https://www.xbox.com/games/store/wild-hearts-standard-edition/9NTFPTBXDDT3" />
            <StoreButton store="steam" href="https://store.steampowered.com/app/1938010" />
          </CardActions>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <CardTitle>Clair Obscur: Expedition 33</CardTitle>
          <CardText>
            Clair Obscur: Expedition 33 is a 2025 turn-based role-playing game developed by Sandfall Interactive and published by Kepler Interactive, layering real-time dodges, parries and counters onto its turn-based combat. Once a year the Paintress wakes and paints a number on her monolith, and everyone of that age crumbles to smoke. Expedition 33 is the latest group to set out to kill her, before the next number is theirs.
          </CardText>
          <CardActions>
            <LinkButton href="https://www.youtube.com/watch?v=RWZ-xf1dslw" target="_blank" rel="noreferrer">Trailer</LinkButton>
            <StoreButton store="playstation" href="https://store.playstation.com/concept/10008503" />
            <StoreButton store="xbox" href="https://www.xbox.com/games/store/clair-obscur-expedition-33/9PPT8K6GQHRZ" />
            <StoreButton store="steam" href="https://store.steampowered.com/app/1903340" />
          </CardActions>
        </CardBody>
        <CardMedia>
          <CardImage $round src={expedition33} alt="Clair Obscur: Expedition 33 cover art" />
        </CardMedia>
      </Card>

      <Card>
        <CardMedia>
          <CardImage $round src={finalfantasy} alt="Final Fantasy VII cover art" />
        </CardMedia>
        <CardBody>
          <CardTitle>Final Fantasy VII</CardTitle>
          <CardText>
            Final Fantasy VII is a 1997 role-playing game developed and published by Square. Cloud Strife, a mercenary and former member of Shinra's elite SOLDIER unit, hires on with the eco-terrorist group AVALANCHE to stop the Shinra Electric Power Company draining the planet's lifeblood as Mako energy, and the job turns into a pursuit of Sephiroth, the man Cloud remembers burning down his hometown.
          </CardText>
          <CardActions>
            <LinkButton href="https://www.youtube.com/watch?v=WlL7thT8LcU" target="_blank" rel="noreferrer">Trailer</LinkButton>
            <StoreButton store="playstation" href="https://store.playstation.com/concept/221537" />
            <StoreButton store="xbox" href="https://www.xbox.com/games/store/final-fantasy-vii/BWKXQC5BL5R1" />
            <StoreButton store="steam" href="https://store.steampowered.com/app/3837340" />
          </CardActions>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <CardTitle>Need for Speed</CardTitle>
          <CardText>
            Need for Speed is a racing series published by Electronic Arts and running since 1994, passed between studios including EA Black Box, Criterion Games and Ghost Games. It is best known for its street racing era, pairing heavily customised cars with police pursuits and trading the clean lines of circuit racing for night runs through open city streets, where the real win is escaping with your money intact.
          </CardText>
          <CardActions>
            <LinkButton href="https://www.youtube.com/watch?v=Y5wssYZHVWc" target="_blank" rel="noreferrer">Trailer</LinkButton>
            <StoreButton store="playstation" href="https://store.playstation.com/concept/212864" />
            <StoreButton store="xbox" href="https://www.xbox.com/games/store/need-for-speed/BXWJNW4170RM" />
            <StoreButton store="steam" href="https://store.steampowered.com/app/1262540" />
          </CardActions>
        </CardBody>
        <CardMedia>
          <CardImage $round src={needforspeed} alt="Need for Speed cover art" />
        </CardMedia>
      </Card>

      <Card>
        <CardMedia>
          <CardImage $round src={remnant2} alt="Remnant 2 cover art" />
        </CardMedia>
        <CardBody>
          <CardTitle>Remnant 2</CardTitle>
          <CardText>
            Remnant 2 is a 2023 third-person souls-like shooter developed by Gunfire Games and published by Gearbox Publishing. Humanity is still losing ground to the Root, an invading growth that spreads from world to world, and you travel by stone portal to fight it across procedurally assembled realms, so each playthrough deals out different areas, bosses and quests for you and up to two other players.
          </CardText>
          <CardActions>
            <LinkButton href="https://www.youtube.com/watch?v=zU6_2QnhP3U" target="_blank" rel="noreferrer">Trailer</LinkButton>
            <StoreButton store="playstation" href="https://store.playstation.com/concept/10004544" />
            <StoreButton store="xbox" href="https://www.xbox.com/games/store/remnant-ii-standard-edition/9P9278ZMGQLJ" />
            <StoreButton store="steam" href="https://store.steampowered.com/app/1282100" />
          </CardActions>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <CardTitle>Diablo Immortal</CardTitle>
          <CardText>
            Diablo Immortal is a 2022 free-to-play action role-playing game developed by Blizzard Entertainment and NetEase for mobile and PC. Set in the twenty years between Diablo II and Diablo III, it sends one of six classes across Sanctuary to hunt the scattered shards of the corrupted Worldstone before Skarn, Diablo's lieutenant, can gather them and bring his master back.
          </CardText>
          <CardActions>
            <LinkButton href="https://www.youtube.com/watch?v=mfm0VHQJZxE" target="_blank" rel="noreferrer">Trailer</LinkButton>
            <StoreButton store="battlenet" href="https://shop.battle.net/family/diablo-immortal" />
            <StoreButton store="appstore" href="https://apps.apple.com/app/diablo-immortal/id1492005122" />
            <StoreButton store="googleplay" href="https://play.google.com/store/apps/details?id=com.blizzard.diablo.immortal" />
          </CardActions>
        </CardBody>
        <CardMedia>
          <CardImage $round src={diabloimmortal} alt="Diablo Immortal cover art" />
        </CardMedia>
      </Card>
    </Section>
  )
}

export default GamesList
