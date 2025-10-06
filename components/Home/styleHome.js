import styled from 'styled-components'

export const HomeContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  display: flex;
`

export const FormContainer = styled.form`
  width: 30%;
  background-color: #131213;
  padding: 50px 30px 50px 30px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
`
export const Heading = styled.h1`
  font-family: 'Roboto';
  font-size: ${props => props.size};
  font-weight: 500;
  color: ${props => props.color};
`

export const Label = styled.label`
  color: #ffffff;
  font-family: 'Roboto';
  font-weight: 400;
  align-self: flex-start;
  margin-bottom: 10px;
`

export const Input = styled.input`
  background-color: #ffffff;
  padding: 8px 10px 8px 10px;
  border: none;
  width: 100%;
  outline: none;
  margin-bottom: 30px;
`

export const Select = styled.select`
  background-color: #ffffff;
  padding: 8px 10px 8px 10px;
  border: none;
  width: 100%;
  outline: none;
  margin-bottom: 30px;
  font-weight: 600;
  color: #323f4b;
`

export const Button = styled.button`
  background-color: #f3aa4e;
  color: #ffffff;
  padding: 10px 20px 10px 20px;
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 600;
  border-radius: 5px;
  border: none;
  cursor: pointer;
`
