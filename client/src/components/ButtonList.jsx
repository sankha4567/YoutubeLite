import Button from './Button'
const items = [
  "Books",
  "Movies",
  "Cooking",
  "Travel",
  "Fitness",
  "Technology",
  "Art",
  "Music",
  "Photography",
  "Dance",
  "Science",
  "Fashion",
];


const ButtonList = () => {
  return (
    <div className='flex flex-wrap px-2 py-2 overflow-x-auto scrollbar-hide'>
      {items?.map((item, index) => (
        <Button name={item} key={index} />
      ))}
    </div>
  )
}

export default ButtonList
