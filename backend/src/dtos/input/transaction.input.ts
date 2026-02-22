import { Field, InputType } from 'type-graphql'
import { TransactionType } from '../../models/transaction.model'
import { GraphQLISODateTime } from 'type-graphql'

@InputType()
export class CreateTransactionInput {
  @Field(() => Number)
  amount!: number

  @Field(() => TransactionType)
  type!: TransactionType

  @Field(() => String, { nullable: true })
  description?: string

  @Field(() => String)
  categoryId!: string

  @Field(() => GraphQLISODateTime, { nullable: true })
  date?: Date
}

@InputType()
export class UpdateTransactionInput {
  @Field(() => Number, { nullable: true })
  amount?: number

  @Field(() => TransactionType, { nullable: true })
  type?: TransactionType

  @Field(() => String, { nullable: true })
  description?: string

  @Field(() => String, { nullable: true })
  categoryId?: string

  @Field(() => GraphQLISODateTime, { nullable: true })
  date?: Date
}