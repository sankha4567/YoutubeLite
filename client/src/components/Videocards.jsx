
// eslint-disable-next-line react/prop-types
const Videocards = ({info}) => {
  
  // eslint-disable-next-line react/prop-types
  const {snippet,statistics}=info;
  // eslint-disable-next-line react/prop-types
  const{channelTitle,title,thumbnails}=snippet;
  return (
    <div className='p-2 m-2 rounded-xl shadow-md card hover:shadow-lg transition-shadow cursor-pointer'>
      <img src={thumbnails?.medium?.url} alt='video' className='rounded-lg w-full object-cover'></img>
      <div className='pt-2 px-1'>
        <p className='font-semibold text-sm leading-snug line-clamp-2 py-1' style={{ color: "var(--text-color)" }}>{title}</p>
        <p className='text-xs opacity-60' style={{ color: "var(--text-color)" }}>{channelTitle}</p>
        <p className='text-xs opacity-50 mt-0.5' style={{ color: "var(--text-color)" }}>{Math.max(Math.ceil(statistics?.viewCount/1000000),3)}M views</p>
      </div>
    </div>
  )
}
// eslint-disable-next-line react/prop-types
export const AdvideoCard = ({ info }) => {
  // eslint-disable-next-line react/prop-types
  const { snippet, statistics } = info;
  // eslint-disable-next-line react/prop-types
  const { channelTitle, title, thumbnails } = snippet;
  return (
    <div className="relative p-2 m-2 w-72 rounded-xl shadow-md card hover:shadow-lg transition-shadow cursor-pointer">
      <div className="absolute top-3 left-3 z-10 bg-yellow-400 text-black text-[10px] font-bold px-2 py-0.5 rounded-md tracking-wide">
        AD
      </div>
      <img src={thumbnails?.medium?.url} alt="video" className="rounded-lg w-full object-cover" />
      <div className="pt-2 px-1">
        <p className="font-semibold text-sm leading-snug line-clamp-2 py-1" style={{ color: "var(--text-color)" }}>{title}</p>
        <p className="text-xs opacity-60" style={{ color: "var(--text-color)" }}>{channelTitle}</p>
        <p className="text-xs opacity-50 mt-0.5" style={{ color: "var(--text-color)" }}>{Math.max(Math.ceil(statistics?.viewCount / 1000000), 3)}M views</p>
      </div>
    </div>
  );
};

export default Videocards
