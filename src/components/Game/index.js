import {OptionImage, OptionListItem, GameOptionButton} from './styledComponent'

const Game = props => {
  const {gameDetails, onClickUser} = props
  const {imageUrl, id} = gameDetails

  const userChoice = () => {
    onClickUser(id)
  }

  return (
    <OptionListItem>
      <GameOptionButton
        type="button"
        onClick={userChoice}
        data-testid={`${id.toLowerCase()}Button`}
      >
        <OptionImage src={imageUrl} alt={id} />
      </GameOptionButton>
    </OptionListItem>
  )
}

export default Game
