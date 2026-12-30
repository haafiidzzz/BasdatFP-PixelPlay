-- Add the bundled PixelPlay game catalog and genre relations.
-- Safe to run more than once.

insert into public.games (nama, price, description)
select seed.nama, 0, seed.description
from (
  values
    (1,  'Subway Surfers',       'Kejar skor tertinggi dalam petualangan arcade tanpa akhir.'),
    (2,  'Doom',                 'Hadapi gerombolan iblis dalam game aksi klasik.'),
    (3,  'Prince of Persia',     'Jelajahi istana dan lewati tantangan platforming.'),
    (4,  'Tomb Raider',          'Ikuti petualangan eksplorasi bersama Lara Croft.'),
    (5,  'SimCity',              'Bangun dan kelola kota impianmu.'),
    (6,  'Total War: Warhammer', 'Pimpin pasukan dalam pertempuran strategi fantasi.'),
    (7,  'Resident Evil 4',      'Bertahan hidup dalam petualangan horor penuh aksi.'),
    (8,  'Batman: Arkham City',  'Jelajahi kota terbuka sebagai Batman.'),
    (9,  'Octopath Traveler',    'Jalani kisah delapan petualang dalam RPG bergaya klasik.'),
    (10, 'Chrono Trigger',       'Ikuti perjalanan lintas waktu dalam RPG klasik.'),
    (11, 'Onimusha',             'Lawan iblis dalam petualangan aksi berlatar Jepang feodal.'),
    (12, 'Harvest Moon',         'Rawat kebun dan jalani kehidupan di desa.'),
    (13, 'Block Blast',          'Susun balok dan pecahkan tantangan puzzle.'),
    (14, 'Temple Run',           'Lari sejauh mungkin sambil menghindari rintangan.'),
    (15, 'Slendrina',            'Uji nyali dalam petualangan horor yang menegangkan.')
) as seed(position, nama, description)
where not exists (
  select 1
  from public.games existing
  where existing.nama = seed.nama
)
order by seed.position;

insert into public.game_genres (game_id, genre_id)
select games.id, genres.id
from (
  values
    ('Subway Surfers', 'arcade'),
    ('Subway Surfers', 'action'),
    ('Doom', 'action'),
    ('Doom', 'shooter'),
    ('Prince of Persia', 'action'),
    ('Prince of Persia', 'adventure'),
    ('Tomb Raider', 'adventure'),
    ('Tomb Raider', 'action'),
    ('SimCity', 'strategy'),
    ('Total War: Warhammer', 'strategy'),
    ('Resident Evil 4', 'horror'),
    ('Resident Evil 4', 'action'),
    ('Resident Evil 4', 'shooter'),
    ('Batman: Arkham City', 'action'),
    ('Batman: Arkham City', 'adventure'),
    ('Octopath Traveler', 'rpg'),
    ('Octopath Traveler', 'adventure'),
    ('Chrono Trigger', 'rpg'),
    ('Chrono Trigger', 'adventure'),
    ('Onimusha', 'action'),
    ('Onimusha', 'adventure'),
    ('Harvest Moon', 'rpg'),
    ('Harvest Moon', 'strategy'),
    ('Block Blast', 'puzzle'),
    ('Block Blast', 'arcade'),
    ('Temple Run', 'arcade'),
    ('Temple Run', 'action'),
    ('Temple Run', 'adventure'),
    ('Slendrina', 'horror')
) as seed(game_name, genre_slug)
join public.games games on games.nama = seed.game_name
join public.genres genres on genres.slug = seed.genre_slug
on conflict do nothing;
