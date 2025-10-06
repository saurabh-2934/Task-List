import {
  ResultContainer,
  Heading,
  Button,
  ParaContainer,
  Para,
  List,
  BtnPara,
  NoItemContainer,
} from './styleResult'

const Result = props => {
  const {tagsList, taskList, onClickTab, isActive} = props

  const changeTab = event => {
    onClickTab(event.target.value)
  }

  return (
    <ResultContainer>
      <Heading color="#ffffff" size="25px">
        Tags
      </Heading>
      <ParaContainer dir="row">
        {tagsList.map(eachData => (
          <li key={eachData.optionId}>
            <Button
              type="button"
              color="#ffffff"
              clicked={eachData.displayText === isActive}
              value={eachData.displayText}
              onClick={changeTab}
            >
              {eachData.displayText}
            </Button>
          </li>
        ))}
      </ParaContainer>
      <Heading color="#ffffff" size="25px">
        Tasks
      </Heading>
      {taskList.length !== 0 && (
        <ParaContainer dir="column">
          {taskList.map(data => (
            <List key={data.id}>
              <Para size="18px">{data.userIput}</Para>
              <BtnPara>{data.tag}</BtnPara>
            </List>
          ))}
        </ParaContainer>
      )}
      {taskList.length === 0 && (
        <NoItemContainer>
          <Para size="20px">No Tasks Added Yet</Para>
        </NoItemContainer>
      )}
    </ResultContainer>
  )
}

export default Result
