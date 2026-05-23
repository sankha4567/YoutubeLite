import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { openMenu } from '../utils/appSlice'
import ButtonList from './ButtonList'
import Videocontainer from './Videocontainer'

const Maincontainer = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(openMenu())
  }, [])

  return (
    <div>
      <ButtonList />
      <Videocontainer />
    </div>
  )
}

export default Maincontainer
