import { PrismaClient, TeamDivision, TournamentType, UserRole, Zone, SeasonPhase } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const southernTeams = [
  "Panthers",
  "BDF IX",
  "Police IX",
  "Titans",
  "Vikings",
  "Wells",
  "Gatalamotho",
  "Bears",
  "UB Giants",
  "BMC",
  "Gideon",
  "Stingers",
  "Dinare",
];

const northernTeams = [
  "Carats",
  "Ghetto Yankees",
  "Scramblers",
  "Comets",
  "Rebels",
  "Rail Giants",
  "Raptures",
  "Diphofu",
  "Sua Raiders",
];

const teamCities: Record<string, string> = {
  "Panthers": "Gaborone",
  "BDF IX": "Gaborone",
  "Police IX": "Gaborone",
  "Titans": "Gaborone",
  "Vikings": "Gaborone",
  "Wells": "Jwaneng",
  "Gatalamotho": "Jwaneng",
  "Bears": "Gaborone",
  "UB Giants": "Gaborone",
  "BMC": "Selebi Phikwe",
  "Gideon": "Gaborone",
  "Stingers": "Gaborone",
  "Dinare": "Gaborone",
  "Carats": "Orapa",
  "Ghetto Yankees": "Francistown",
  "Scramblers": "Francistown",
  "Comets": "Francistown",
  "Rebels": "Orapa",
  "Rail Giants": "Francistown",
  "Raptures": "Francistown",
  "Diphofu": "Francistown",
  "Sua Raiders": "Francistown"
};

async function createClubAndTeams(name: string, zone: Zone, city: string) {
  return prisma.club.create({
    data: {
      name,
      city,
      country: "Botswana",
      zone,
      teams: {
        create: [
          {
            name: `${name} Men`,
            division: TeamDivision.MEN,
            zone,
            coachName: `Coach ${name} Men`,
            chemistryScore: 75,
            fitnessScore: 80,
          },
          {
            name: `${name} Ladies`,
            division: TeamDivision.LADIES,
            zone,
            coachName: `Coach ${name} Ladies`,
            chemistryScore: 73,
            fitnessScore: 79,
          }
        ],
      },
    },
    include: { teams: true },
  });
}

function samplePlayers(teamId: string, baseName: string) {
  return [
    {
      teamId,
      firstName: baseName.split(" ")[0],
      lastName: "Captain",
      age: 25,
      position: "Pitcher",
      rating: 78,
      potential: 85,
      peakAge: 29,
      form: 3,
      fitness: 90,
      marketValue: 150000,
    },
    {
      teamId,
      firstName: baseName.split(" ")[0],
      lastName: "Slugger",
      age: 22,
      position: "Shortstop",
      rating: 74,
      potential: 86,
      peakAge: 28,
      form: 4,
      fitness: 92,
      marketValue: 140000,
    },
  ];
}

async function main() {
  await prisma.transferBid.deleteMany();
  await prisma.transfer.deleteMany();
  await prisma.match.deleteMany();
  await prisma.competitionStanding.deleteMany();
  await prisma.tournament.deleteMany();
  await prisma.adPlacement.deleteMany();
  await prisma.player.deleteMany();
  await prisma.team.deleteMany();
  await prisma.club.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("password123", 10);

  await prisma.user.create({
    data: {
      name: "Sylvester",
      email: "admin@diamondleague.app",
      passwordHash,
      role: UserRole.LEAGUE_ADMIN,
    },
  });

  const createdClubs = [];
  for (const name of southernTeams) {
    createdClubs.push(await createClubAndTeams(name, Zone.SOUTHERN, teamCities[name]));
  }
  for (const name of northernTeams) {
    createdClubs.push(await createClubAndTeams(name, Zone.NORTHERN, teamCities[name]));
  }

  for (const club of createdClubs) {
    for (const team of club.teams) {
      await prisma.player.createMany({
        data: samplePlayers(team.id, team.name),
      });
    }
  }

  await prisma.tournament.createMany({
    data: [
      {
        name: "DiamondLeague Easter Tournament",
        type: TournamentType.EASTER,
        startDate: new Date("2026-04-03"),
        endDate: new Date("2026-04-06"),
        qualifyingTeams: 8,
        divisions: "MEN,LADIES",
        qualificationRule: "8 teams qualify through eliminations for men and ladies",
      },
      {
        name: "Selebi Phikwe Extravaganza",
        type: TournamentType.SELEBI_PHIKWE_EXTRAVAGANZA,
        startDate: new Date("2026-07-16"),
        endDate: new Date("2026-07-20"),
        qualifyingTeams: 8,
        divisions: "MEN,LADIES",
        qualificationRule: "8 teams qualify through eliminations for men and ladies",
      },
      {
        name: "DiamondLeague Independence Tournament",
        type: TournamentType.INDEPENDENCE,
        startDate: new Date("2026-09-30"),
        endDate: new Date("2026-10-03"),
        qualifyingTeams: 8,
        divisions: "MEN,LADIES",
        qualificationRule: "8 teams qualify through eliminations for men and ladies",
      },
      {
        name: "DiamondLeague Top 8 Championship",
        type: TournamentType.TOP8_CHAMPIONSHIP,
        startDate: new Date("2026-11-10"),
        endDate: new Date("2026-11-15"),
        qualifyingTeams: 8,
        divisions: "MEN,LADIES",
        qualificationRule: "Top 4 teams from Southern and Top 4 teams from Northern qualify. Winner becomes league champion.",
      },
    ],
  });

  const menTeams = await prisma.team.findMany({ where: { division: TeamDivision.MEN } });
  const ladiesTeams = await prisma.team.findMany({ where: { division: TeamDivision.LADIES } });

  for (const divisionTeams of [menTeams, ladiesTeams]) {
    for (const team of divisionTeams) {
      await prisma.competitionStanding.create({
        data: {
          seasonName: "DiamondLeague 2026",
          zone: team.zone,
          division: team.division,
          phase: SeasonPhase.REGULAR_SEASON,
          teamId: team.id,
          played: 6,
          wins: Math.floor(Math.random() * 6),
          draws: Math.floor(Math.random() * 2),
          losses: Math.floor(Math.random() * 3),
          runsFor: 20 + Math.floor(Math.random() * 30),
          runsAgainst: 15 + Math.floor(Math.random() * 20),
          runDifference: 5 + Math.floor(Math.random() * 10),
          points: 9 + Math.floor(Math.random() * 12),
        },
      });
    }
  }

  const panthersMen = menTeams.find(t => t.name === "Panthers Men");
  const bearsMen = menTeams.find(t => t.name === "Bears Men");
  const player = await prisma.player.findFirst({ where: { teamId: panthersMen?.id } });

  if (panthersMen && bearsMen && player) {
    await prisma.transfer.create({
      data: {
        playerId: player.id,
        fromTeamId: panthersMen.id,
        toTeamId: bearsMen.id,
        askingPrice: 175000,
        status: "OPEN",
      },
    });
  }

  await prisma.adPlacement.createMany({
    data: [
      {
        title: "Boost your star player",
        body: "Buy a Gold Upgrade Card and raise performance for the next big derby.",
        cta: "Buy upgrade card",
        placement: "PLAYER_SCREEN_TOP",
      },
      {
        title: "Prepare for Top 8",
        body: "Upgrade key players before the championship race starts.",
        cta: "Open player upgrades",
        placement: "DASHBOARD_BANNER",
      }
    ],
  });

  console.log("Seed complete");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
