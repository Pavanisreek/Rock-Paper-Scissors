import {Component} from 'react'

import {RiCloseLine} from 'react-icons/ri'

import Popup from 'reactjs-popup'

import 'reactjs-popup/dist/index.css'

import Game from '../Game'

import {
  AppCon,
  ResultCon,
  OptionCon,
  Option,
  ScoreContainer,
  ScorePhrase,
  ScoreNumber,
  GameViewContainer,
  GameOptionsList,
  PopupContainer,
  TriggerButton,
  CloseButton,
  PopUpImage,
  PopUpBody,
  GameResultViewContainer,
  SelectedOptionsContainer,
  GameUserOptionContainer,
  GameParticipantText,
  GameParticipantChoiceImage,
  ResultText,
  PlayAgainButton,
} from './styledComponent'

const apiConstants = {
  inProgress: 'IN_PROGRESS',
  win: 'WIN',
  lost: 'LOST',
  draw: 'DRAW',
}

class RockPaperScissor extends Component {
  state = {
    userChoice: '',
    opponentChoice: '',
    apiStatus: apiConstants.inProgress,
    score: 0,
  }

  getOpponentGame = () => {
    const {choicesList} = this.props
    const OpponentIndex = choicesList.map(e => e.id)
    const randomChoice = Math.floor(Math.random() * 3)
    return OpponentIndex[randomChoice]
  }

  onClickUser = id => {
    this.setState(
      {userChoice: id, opponentChoice: this.getOpponentGame()},
      this.evaluateGame,
    )
  }

  onClickGameView = () => {
    this.setState({apiStatus: apiConstants.inProgress})
  }

  evaluateGame = () => {
    const {userChoice, opponentChoice} = this.state

    if (userChoice === opponentChoice) {
      this.setState({apiStatus: apiConstants.draw})
    } else if (userChoice === 'ROCK') {
      if (opponentChoice === 'SCISSORS') {
        this.setState(e => ({apiStatus: apiConstants.win, score: e.score + 1}))
      } else {
        this.setState(e => ({apiStatus: apiConstants.lost, score: e.score - 1}))
      }
    } else if (userChoice === 'PAPER') {
      if (opponentChoice === 'ROCK') {
        this.setState(e => ({apiStatus: apiConstants.win, score: e.score + 1}))
      } else {
        this.setState(e => ({apiStatus: apiConstants.lost, score: e.score - 1}))
      }
    } else if (userChoice === 'SCISSORS') {
      if (opponentChoice === 'PAPER') {
        this.setState(e => ({apiStatus: apiConstants.win, score: e.score + 1}))
      } else {
        this.setState(e => ({apiStatus: apiConstants.lost, score: e.score - 1}))
      }
    }
  }

  renderInProgressPage = () => {
    const {choicesList} = this.props

    return (
      <GameOptionsList>
        {choicesList.map(e => (
          <Game gameDetails={e} key={e.id} onClickUser={this.onClickUser} />
        ))}
      </GameOptionsList>
    )
  }

  renderWinPage = () => {
    const {choicesList} = this.props
    const {userChoice, opponentChoice} = this.state

    const getUser = choicesList.filter(e => e.id === userChoice)
    const userIndex = getUser[0]

    const getOpponent = choicesList.filter(e => e.id === opponentChoice)
    const opponentIndexValue = getOpponent[0]

    return (
      <GameResultViewContainer>
        <SelectedOptionsContainer>
          <GameUserOptionContainer>
            <GameParticipantText>YOU</GameParticipantText>
            <GameParticipantChoiceImage
              src={userIndex.imageUrl}
              alt="your choice"
            />
          </GameUserOptionContainer>
          <GameResultViewContainer>
            <GameParticipantText>OPPONENT</GameParticipantText>
            <GameParticipantChoiceImage
              src={opponentIndexValue.imageUrl}
              alt="opponent choice"
            />
          </GameResultViewContainer>
        </SelectedOptionsContainer>
        <ResultText>YOU WON</ResultText>
        <PlayAgainButton type="button" onClick={this.onClickGameView}>
          PLAY AGAIN
        </PlayAgainButton>
      </GameResultViewContainer>
    )
  }

  renderDrawPage = () => {
    const {choicesList} = this.props
    const {userChoice, opponentChoice} = this.state

    const getUser = choicesList.filter(e => e.id === userChoice)
    const userIndex = getUser[0]

    const getOpponent = choicesList.filter(e => e.id === opponentChoice)
    const opponentIndexValue = getOpponent[0]

    return (
      <GameResultViewContainer>
        <SelectedOptionsContainer>
          <GameUserOptionContainer>
            <GameParticipantText>YOU</GameParticipantText>
            <GameParticipantChoiceImage
              src={userIndex.imageUrl}
              alt="your choice"
            />
          </GameUserOptionContainer>
          <GameResultViewContainer>
            <GameParticipantText>OPPONENT</GameParticipantText>
            <GameParticipantChoiceImage
              src={opponentIndexValue.imageUrl}
              alt="opponent choice"
            />
          </GameResultViewContainer>
        </SelectedOptionsContainer>
        <ResultText>IT IS DRAW</ResultText>
        <PlayAgainButton type="button" onClick={this.onClickGameView}>
          PLAY AGAIN
        </PlayAgainButton>
      </GameResultViewContainer>
    )
  }

  renderLostPage = () => {
    const {choicesList} = this.props
    const {userChoice, opponentChoice} = this.state

    const getUser = choicesList.filter(e => e.id === userChoice)
    const userIndex = getUser[0]

    const getOpponent = choicesList.filter(e => e.id === opponentChoice)
    const opponentIndexValue = getOpponent[0]

    return (
      <GameResultViewContainer>
        <SelectedOptionsContainer>
          <GameUserOptionContainer>
            <GameParticipantText>YOU</GameParticipantText>
            <GameParticipantChoiceImage
              src={userIndex.imageUrl}
              alt="your choice"
            />
          </GameUserOptionContainer>
          <GameResultViewContainer>
            <GameParticipantText>OPPONENT</GameParticipantText>
            <GameParticipantChoiceImage
              src={opponentIndexValue.imageUrl}
              alt="opponent choice"
            />
          </GameResultViewContainer>
        </SelectedOptionsContainer>
        <ResultText>YOU LOSE</ResultText>
        <PlayAgainButton type="button" onClick={this.onClickGameView}>
          PLAY AGAIN
        </PlayAgainButton>
      </GameResultViewContainer>
    )
  }

  renderGamePage = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiConstants.win:
        return this.renderWinPage()
      case apiConstants.draw:
        return this.renderDrawPage()
      case apiConstants.lost:
        return this.renderLostPage()
      case apiConstants.inProgress:
        return this.renderInProgressPage()
      default:
        return null
    }
  }

  render() {
    const {score} = this.state
    return (
      <AppCon>
        <ResultCon>
          <OptionCon>
            <Option>
              ROCK
              <br />
              <br />
              PAPER
              <br />
              <br />
              SCISSORS
            </Option>
          </OptionCon>
          <ScoreContainer>
            <ScorePhrase>Score</ScorePhrase>
            <ScoreNumber>{score}</ScoreNumber>
          </ScoreContainer>
        </ResultCon>
        <GameViewContainer>{this.renderGamePage()}</GameViewContainer>
        <PopupContainer>
          <Popup
            modal
            trigger={<TriggerButton type="button">Rules</TriggerButton>}
            closeOnEscape
            window
          >
            {close => (
              <PopUpBody>
                <PopUpImage
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                  alt="rules"
                />

                <CloseButton type="button" onClick={() => close()}>
                  <RiCloseLine />
                </CloseButton>
              </PopUpBody>
            )}
          </Popup>
        </PopupContainer>
      </AppCon>
    )
  }
}

export default RockPaperScissor
