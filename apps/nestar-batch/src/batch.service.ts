import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PropertyStatus } from '../../nestar-api/src/libs/enums/property.enum.js';
import { MemberStatus, MemberType } from '../../nestar-api/src/libs/enums/member.enum.js';

@Injectable()
export class BatchService {
  constructor(
    @InjectModel('Property') private readonly propertyModel: Model<any>,
    @InjectModel('Member') private readonly memberModel: Model<any>,
  ) {}

  public async batchRollback(): Promise<void> {
    await this.propertyModel
      .updateMany({ propertyStatus: PropertyStatus.ACTIVE }, { propertyRank: 0 })
      .exec();

    await this.memberModel
      .updateMany({ memberStatus: MemberStatus.ACTIVE, memberType: MemberType.AGENT }, { memberRank: 0 })
      .exec();
  }

  public async batchTopProperties(): Promise<void> {
    const properties = await this.propertyModel
      .find({ propertyStatus: PropertyStatus.ACTIVE, propertyRank: 0})
      .exec();

    const promisedList = properties.map(async (ele) => {
      const { _id, propertyLikes, propertyViews } = ele;
      const rank = propertyLikes * 2 + propertyViews *1 ;
      return await this.propertyModel.findByIdAndUpdate(_id, { propertyRank: rank }).exec();
    });
    await Promise.all(promisedList);
  }

  public async batchTopAgents(): Promise<void> {
    const agents = await this.memberModel
      .find(
        { memberStatus: MemberStatus.ACTIVE, 
          memberType: MemberType.AGENT,
          memberRank: 0,
        })
      .exec();

    const promisedList = agents.map(async (ele) => {
      const { _id, memberProperties, memberArticles, memberLikes, memberViews } = ele;
      const rank =
        memberProperties  * 5 + memberArticles * 3 + memberLikes * 2 + memberViews * 1;
      return await this.memberModel.findByIdAndUpdate(_id, { memberRank: rank }).exec();
    });
    await Promise.all(promisedList);
  }

  public getHello(): string {
    return 'Hello World!';
  }
}
