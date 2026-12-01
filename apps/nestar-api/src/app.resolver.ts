import {Query, Resolver} from '@nestjs/graphql';

@Resolver() // it makes the class resolver
export class AppResolver {
    @Query(() => String)
    public sayHello(): string {
        return 'GraphQL API Server'
    }
}