import styled from "styled-components";

export const Container = styled.div`
  max-width:600px;
  margin:40px auto;
  padding:20px;
`;

export const Card = styled.div`
  background:${({ theme }) => theme.card};
  padding:15px;
  border-radius:8px;
`;

export const Input = styled.input`
  padding:10px;
  width:100%;
  margin-bottom:10px;
`;

export const Button = styled.button`
  padding:10px;
  border:none;
  cursor:pointer;
  background:${({ theme }) => theme.button};
  color:white;
`;

export const TaskRow = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-top:10px;
`;