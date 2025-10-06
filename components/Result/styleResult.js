import styled from 'styled-components'

export const ResultContainer = styled.div`
  width: 70%;
  background-color: #000000;
  min-height: 100vh;
  padding: 20px;
`

export const Heading = styled.h1`
  font-family: 'Roboto';
  font-size: ${props => props.size};
  font-weight: 500;
  color: ${props => props.color};
`

export const Button = styled.button`
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 600;
  color: ${props => props.color};
  background-color: ${props => (props.clicked ? '#f3aa4e' : 'transparent')};
  border-radius: 15px;
  border: 1px solid #f3aa4e;
  padding: 3px 20px 3px 20px;
  margin-right: 30px;
  cursor: pointer;
`

export const ParaContainer = styled.ul`
  padding: 0px;
  list-style-type: none;
  display: flex;
  flex-direction: ${props => props.dir}
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
`

export const Para = styled.p`
  font-family: 'Roboto';
  font-size: ${props => props.size};
  font-weight: 500;
  color: #ffffff;
`

export const List = styled.li`
  background-color: #131213;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0px 20px 0px 20px;
  margin-bottom: 10px;
  width: 100%;
`

export const NoItemContainer = styled.div`
  height: 50vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const BtnPara = styled.p`
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 600;
  color: #323f4b;
  background-color: #f3aa4e;
  border-radius: 15px;
  border: 1px solid #f3aa4e;
  padding: 3px 20px 3px 20px;
  margin-right: 30px;
  cursor: pointer;
`
