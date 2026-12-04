import { toPageBlocks, type PageBlock } from '../blocks'
import { cache } from 'react'
import { getPayload } from '../payload'

export type StreamLink = { platform: string; handle?: string; url: string }
export type StreamChannel = {
  name: string
  slug?: string
  story?: string
  games?: string
  highlights?: { title: string; text?: string }[]
  shots?: { url: string; caption?: string; character?: boolean | null }[]
  trailerUrl?: string
  trailerPoster?: string
  clips?: { url: string; poster?: string; caption?: string; vertical?: boolean | null }[]
  language?: string
  description?: string
  theme?: 'rose' | 'violet'
  logoUrl?: string
  imageUrl?: string
  videoUrl?: string
  videoVerticalUrl?: string
  links?: StreamLink[]
  blocks?: PageBlock[]
}
export type CMSStreaming = { eyebrow: string; title: string; intro: string; channels: StreamChannel[] }

export const STREAMING_DEFAULTS: CMSStreaming = {
  eyebrow: 'Off the clock',
  title: 'I also stream',
  intro: 'Two channels, two languages: Dutch with the group, English on my own.',
  channels: [
    {
      name: 'EenAllesKanaal',
      slug: 'eenalleskanaal',
      story: `EenAllesKanaal, EAK for short, is Bart, Jos and me: three people with a passion for gaming, entertainment and having a good time. We sometimes take the games seriously, but never ourselves.

The name means "one everything channel", and that is how the YouTube channel has been used: vlogs, games, tutorials, giveaways, events, livestreams and series. Jos and I even wrote and sang a parody song, "Hariger", to celebrate 300 subscribers.

We are not good at planning, so there is no fixed schedule. Streams happen when they happen, on Twitch first, with clips and videos spread over YouTube, TikTok, Instagram and Kick. Everyone is welcome to talk along in chat or join the Discord. Unleash the moment.`,
      games: 'Minecraft, Hogwarts Legacy, Battlefield REDSEC',
      highlights: [
        { title: 'Thirteen alert looks', text: 'Every follow, sub, gift, bits or raid alert gets one of thirteen designs, from wanted poster to slot machine, and avoids repeating the recent ones.' },
        { title: 'EAK Party', text: 'A follow, sub, gift, bits, raid or TikTok gift starts a party on screen: emote rain, a conga line, a disco ball, fireworks or a laser show, with synthesised music. Bigger events throw bigger parties.' },
        { title: 'Webcam roulette', text: 'Viewers redeem it and our faces get a random effect for 15 seconds, from giant eyes and alien heads to cat ears. The stickers follow our faces.' },
        { title: 'Stream Crash', text: 'A channel point reward that makes the whole stream appear to break.' },
        { title: 'Jumpscares and fake pop-ups', text: 'Rewards can set off a jumpscare, a suspicious WhatsApp message or a "premium trial" pop-up in 144p.' },
        { title: 'Shameless self-promotion', text: 'A viewer shoutout that puts one of their own clips on the big screen.' },
        { title: 'Talk to the stream', text: 'We can say a phrase out loud to make a clip, switch to "be right back" or return to the game.' },
        { title: 'Wide and vertical at once', text: 'Every scene also exists in an upright version, so TikTok gets its own layout, chat and alerts.' },
      ],
      shots: [
      { url: '/stream/eak-alert-wanted.webp', caption: 'Sub alert: wanted poster' },
      { url: '/stream/eak-alert-news.webp', caption: 'Sub alert: breaking news' },
      { url: '/stream/eak-alert-arcade.webp', caption: 'Sub alert: arcade combo' },
      { url: '/stream/eak-alert-slots.webp', caption: 'Sub alert: slot machine' },
      { url: '/stream/eak-alert-comic.webp', caption: 'Sub alert: comic blast' },
      { url: '/stream/eak-alert-levelup.webp', caption: 'Sub alert: level up' },
      { url: '/stream/eak-stinger-poster.webp', caption: 'The transition between scenes' }],
      trailerUrl: '/stream/clips/eak-trailer.mp4',
      trailerPoster: '/stream/clips/eak-trailer.webp',
      clips: [
        { url: '/stream/clips/eak-karaoke.mp4', poster: '/stream/clips/eak-karaoke.webp', caption: 'Karaoke in Minecraft', vertical: false },
        { url: '/stream/clips/eak-parkour.mp4', poster: '/stream/clips/eak-parkour.webp', caption: 'Falling with style', vertical: false },
        { url: '/stream/clips/eak-horror.mp4', poster: '/stream/clips/eak-horror.webp', caption: 'Something on the radio', vertical: false },
        { url: '/stream/clips/eak-heist.mp4', poster: '/stream/clips/eak-heist.webp', caption: 'The heist', vertical: true },
        { url: '/stream/clips/eak-cayo.mp4', poster: '/stream/clips/eak-cayo.webp', caption: 'Leaving Cayo Perico', vertical: true },
        { url: '/stream/clips/eak-pvp.mp4', poster: '/stream/clips/eak-pvp.webp', caption: 'Minecraft duel', vertical: false },
        { url: '/stream/clips/eak-battlefield-1.mp4', poster: '/stream/clips/eak-battlefield-1.webp', caption: 'Battlefield, part one', vertical: false },
        { url: '/stream/clips/eak-battlefield-2.mp4', poster: '/stream/clips/eak-battlefield-2.webp', caption: 'Battlefield, part two', vertical: false },
        { url: '/stream/clips/eak-battlefield-3.mp4', poster: '/stream/clips/eak-battlefield-3.webp', caption: 'Battlefield, part three', vertical: false },
        { url: '/stream/clips/eak-battlefield-4.mp4', poster: '/stream/clips/eak-battlefield-4.webp', caption: 'Battlefield, part four', vertical: false },
        { url: '/stream/clips/eak-rooftop.mp4', poster: '/stream/clips/eak-rooftop.webp', caption: 'Rooftop run', vertical: true },
        { url: '/stream/clips/eak-helicopter.mp4', poster: '/stream/clips/eak-helicopter.webp', caption: 'Helicopter trouble', vertical: true },
        { url: '/stream/clips/eak-convoy.mp4', poster: '/stream/clips/eak-convoy.webp', caption: 'The convoy', vertical: true },
      ],
      language: 'Nederlands',
      description: 'Bart, Jos and me. Gaming, hilarious moments and spontaneous chaos, streamed and recorded in Dutch.',
      theme: 'violet',
      logoUrl: '/stream/eak-wordmark.webp',
      imageUrl: '/stream/eak-bear.webp',
      videoUrl: '/stream/eak-stinger-landscape.mp4',
      videoVerticalUrl: '/stream/eak-stinger-vertical.mp4',
      links: [
        { platform: 'Twitch', handle: 'official_eak', url: 'https://www.twitch.tv/official_eak' },
        { platform: 'YouTube', handle: '@EenAllesKanaal', url: 'https://www.youtube.com/@EenAllesKanaal' },
        { platform: 'TikTok', handle: '@eenalleskanaal', url: 'https://www.tiktok.com/@eenalleskanaal' },
        { platform: 'Instagram', handle: '@official_eak', url: 'https://www.instagram.com/official_eak/' },
        { platform: 'Kick', handle: 'EenAllesKanaal', url: 'https://kick.com/eenalleskanaal' },
      ],
    },
    {
      name: 'Zephikyu',
      slug: 'zephikyu',
      story: `Zephikyu is my own channel. I stream there as a PNGtuber: there is no webcam, a chibi character called Zeph takes my place. Zeph's mouth opens with my voice, the smile follows my pitch and the head nods while I talk. The model is a free chibi base by D.MAF, recoloured with my own eyes and cat ears.

Everything on screen was rebuilt for this channel in one style: gaming, wide gaming, intermission and be-right-back scenes, each in a landscape and an upright version, with a "Ritual Iris" transition between them. It all runs through Streamer.bot and OBS, without StreamElements.

Usually it is just me gaming in my room, with the occasional rare moment of social behaviour in chat. Friends can appear next to Zeph as their own characters through PNGCalls, an overlay I built.

The house rules are simple: be kind, no spam, no self-promotion, no random links, and keep it cozy. Jokes are welcome, drama is not.`,
      games: 'Minecraft, R.E.P.O., Ghost Exile',
      highlights: [
        { title: 'Zeph on screen', text: 'The character reacts to my microphone, and friends can join as their own characters next to it.' },
        { title: 'GIF Gacha', text: 'Spend a reward and pull one of 28 Zeph animations.' },
        { title: 'Loyalty stamps', text: 'Claim a stamp and fill up your card over time.' },
        { title: 'Monster vending machine', text: 'Crack a can from the vending machine and add to your collection.' },
        { title: 'Stream Crash', text: 'One reward, eight ways to break: blue screen, update screen, no signal, virus pop-ups, an incoming call and more.' },
        { title: 'Suspicious WhatsApp', text: 'A very trustworthy message pops up on screen.' },
        { title: 'Shameless self-promotion', text: 'A viewer shoutout that shows off their own channel.' },
        { title: 'Say it, it happens', text: '"Clip that", "intermission" and "back to game" work by voice, so hands stay on the game.' },
        { title: 'Twitch and TikTok together', text: 'One chat feed with a word filter, alerts for both, a wide layout for Twitch and an upright one for TikTok.' },
        { title: 'Be right back', text: 'While I am away a sleeping Zeph keeps watch and a timer shows how long I have been gone.' },
      ],
      shots: [
      { url: '/stream/zeph-scene-intermission.webp', caption: 'Intermission screen, with demo chat' },
      { url: '/stream/zeph-scene-brb.webp', caption: 'Be right back, with demo chat' },
      { url: '/stream/zeph-scene-gaming.webp', caption: 'Gaming layout, the game goes in the frame' },
      { url: '/stream/zeph-dance.webp', caption: 'Dancing', character: true },
      { url: '/stream/zeph-lurk.webp', caption: 'Lurking', character: true },
      { url: '/stream/zeph-sleep.webp', caption: 'Sleeping', character: true }],
      trailerUrl: '/stream/clips/zeph-trailer.mp4',
      trailerPoster: '/stream/clips/zeph-trailer.webp',
      clips: [
        { url: '/stream/clips/zeph-horse.mp4', poster: '/stream/clips/zeph-horse.webp', caption: 'The horse in question', vertical: true },
        { url: '/stream/clips/zeph-robot.mp4', poster: '/stream/clips/zeph-robot.webp', caption: 'Robots in R.E.P.O.', vertical: true },
        { url: '/stream/clips/zeph-pumpkins.mp4', poster: '/stream/clips/zeph-pumpkins.webp', caption: 'Horsee weee', vertical: true },
        { url: '/stream/clips/zeph-shopping.mp4', poster: '/stream/clips/zeph-shopping.webp', caption: 'Aggressive shopping', vertical: true },
        { url: '/stream/clips/zeph-fell.mp4', poster: '/stream/clips/zeph-fell.webp', caption: 'Also fell', vertical: true },
        { url: '/stream/clips/zeph-tired.mp4', poster: '/stream/clips/zeph-tired.webp', caption: 'Tired of this', vertical: true },
        { url: '/stream/clips/zeph-witness.mp4', poster: '/stream/clips/zeph-witness.webp', caption: 'What did I witness', vertical: true },
        { url: '/stream/clips/zeph-unicorn.mp4', poster: '/stream/clips/zeph-unicorn.webp', caption: 'Pink fluffy unicorn', vertical: true },
      ],
      language: 'English',
      description: 'My own English channel as a PNGtuber: no webcam, just Zeph, games and chat.',
      theme: 'rose',
      logoUrl: '/stream/zephikyu-wordmark.webp',
      imageUrl: '/stream/zeph-popcorn.webp',
      links: [
        { platform: 'Twitch', handle: 'Zephikyu', url: 'https://www.twitch.tv/zephikyu' },
        { platform: 'TikTok', handle: '@zephikyu', url: 'https://www.tiktok.com/@zephikyu' },
      ],
    },
  ],
}

type Upload = { url?: string | null } | number | null | undefined
const uploaded = (file: Upload) => (typeof file === 'object' && file?.url) || undefined

/** An uploaded file wins over the typed path. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function withUploads(channel: any): StreamChannel {
  return {
    ...channel,
    blocks: toPageBlocks(channel.layout),
    logoUrl: uploaded(channel.logoFile) ?? channel.logoUrl,
    imageUrl: uploaded(channel.imageFile) ?? channel.imageUrl,
    videoUrl: uploaded(channel.videoFile) ?? channel.videoUrl,
    videoVerticalUrl: uploaded(channel.videoVerticalFile) ?? channel.videoVerticalUrl,
    trailerUrl: uploaded(channel.trailerFile) ?? channel.trailerUrl,
    trailerPoster: uploaded(channel.trailerPosterFile) ?? channel.trailerPoster,
    shots: channel.shots?.map((shot: any) => ({ ...shot, url: uploaded(shot.file) ?? shot.url ?? '' })),
    clips: channel.clips?.map((clip: any) => ({ ...clip, url: uploaded(clip.file) ?? clip.url ?? '', poster: uploaded(clip.posterFile) ?? clip.poster })),
  }
}

export const getStreaming = cache(async (): Promise<CMSStreaming> => {
  try {
    const payload = await getPayload()
    const data = (await payload.findGlobal({ slug: 'streaming' as never, depth: 1 })) as unknown as Partial<CMSStreaming>
    return {
      eyebrow: data.eyebrow || STREAMING_DEFAULTS.eyebrow,
      title: data.title || STREAMING_DEFAULTS.title,
      intro: data.intro || STREAMING_DEFAULTS.intro,
      channels: data.channels?.length ? data.channels.map(withUploads) : STREAMING_DEFAULTS.channels,
    }
  } catch {
    return STREAMING_DEFAULTS
  }
})
