import { gql } from "@apollo/client"

export const LIST_TRANSACTIONS = gql`
  query ListTransactions {
    listTransactions {
      id
      amount
      type
      description
      categoryId
      date
      userId
      createdAt
      updatedAt
    }
  }
`

export const GET_TRANSACTION = gql`
  query GetTransaction($id: String!) {
    getTransaction(id: $id) {
      id
      amount
      type
      description
      categoryId
      date
      userId
      createdAt
      updatedAt
    }
  }
`
