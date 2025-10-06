import {Component} from 'react'
import {v4 as uuidV4} from 'uuid'

import Result from '../Result'
import {
  HomeContainer,
  FormContainer,
  Heading,
  Label,
  Input,
  Select,
  Button,
} from './styleHome'

const tagsList = [
  {
    optionId: 'HEALTH',
    displayText: 'Health',
  },
  {
    optionId: 'EDUCATION',
    displayText: 'Education',
  },
  {
    optionId: 'ENTERTAINMENT',
    displayText: 'Entertainment',
  },
  {
    optionId: 'SPORTS',
    displayText: 'Sports',
  },
  {
    optionId: 'TRAVEL',
    displayText: 'Travel',
  },
  {
    optionId: 'OTHERS',
    displayText: 'Others',
  },
]

class Home extends Component {
  state = {
    taskList: [],
    userIput: '',
    tagId: tagsList[0].optionId,
    activeId: '',
  }

  onChangeUserInpuut = event => {
    this.setState({userIput: event.target.value})
  }

  onChangeTag = event => {
    this.setState({tagId: event.target.value})
  }

  onSubmitForm = event => {
    event.preventDefault()

    const {userIput, tagId} = this.state

    const tagInfo = tagsList.filter(eachData => eachData.optionId === tagId)

    const result = {id: uuidV4(), userIput, tag: tagInfo[0].displayText}

    if (userIput !== '') {
      this.setState(prevState => ({
        taskList: [...prevState.taskList, result],
        userIput: '',
        tagId: tagsList[0].optionId,
      }))
    }
  }

  onClickTab = id => {
    const {activeId} = this.state

    if (activeId === id) {
      this.setState({activeId: ''})
    } else {
      this.setState({activeId: id})
    }
  }

  render() {
    const {taskList, activeId, userIput, tagId} = this.state

    const newResult =
      activeId !== ''
        ? taskList.filter(newData => newData.tag === activeId)
        : taskList
    return (
      <HomeContainer>
        <FormContainer onSubmit={this.onSubmitForm}>
          <Heading color="#f3aa4e" size="25px">
            Create a Task!
          </Heading>
          <Label htmlFor="task">Task</Label>
          <Input
            id="task"
            placeholder="Enter the task here"
            value={userIput}
            onChange={this.onChangeUserInpuut}
          />
          <Label htmlFor="tags">Tags</Label>
          <Select id="tags" value={tagId} onChange={this.onChangeTag}>
            {tagsList.map(eachData => (
              <option key={eachData.optionId} value={eachData.optionId}>
                {eachData.displayText}
              </option>
            ))}
          </Select>
          <Button type="submit">Add Task</Button>
        </FormContainer>
        <Result
          tagsList={tagsList}
          taskList={newResult}
          onClickTab={this.onClickTab}
          isActive={activeId}
        />
      </HomeContainer>
    )
  }
}

export default Home
