import subwaySurf from '../assets/subway surf.gif';
import doom from '../assets/Doom.gif';
import princePersia from '../assets/princepersia.gif';
import tombRaider from '../assets/tombraider.gif';
import simcity from '../assets/simcity.gif';
import warhammer from '../assets/twwarhammer.gif';
import re4 from '../assets/re4.gif';
import batman from '../assets/batmansad.gif';
import octopath from '../assets/otrav.gif';
import chronoTrigger from '../assets/ctrigger.gif';
import onimusha from '../assets/onimusha.gif';
import harvest from '../assets/harvest.gif';
import blockBlast from '../assets/bb.gif';
import temple from '../assets/temple.gif';
import slendrina from '../assets/slendrina.gif';

const GAME_IMAGES = {
  'Subway Surfers': subwaySurf,
  Doom: doom,
  'Prince of Persia': princePersia,
  'Tomb Raider': tombRaider,
  SimCity: simcity,
  Simcity: simcity,
  'Total War: Warhammer': warhammer,
  'Resident Evil 4': re4,
  'Batman: Arkham City': batman,
  'Octopath Traveler': octopath,
  'Chrono Trigger': chronoTrigger,
  Onimusha: onimusha,
  'Harvest Moon': harvest,
  'Block Blast': blockBlast,
  'Temple Run': temple,
  Slendrina: slendrina,
};

export const getGameImageUrl = (game) => {
  if (GAME_IMAGES[game?.nama]) return GAME_IMAGES[game.nama];
  if (game?.thumbnail && import.meta.env.VITE_SUPABASE_URL) {
    return `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/game-thumbnail/${game.thumbnail}`;
  }
  return `https://placehold.co/640x480/11191a/c6f36b?text=${encodeURIComponent(game?.nama || 'PixelPlay')}`;
};
