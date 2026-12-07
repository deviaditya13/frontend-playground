import { CheatsheetModule } from '../types/cheatsheet';
import { dasarOperatorModule } from './01-dasar-operator';
import { stringNumberModule } from './02-string-number';
import { conditionModule } from './03-condition';
import { loopingModule } from './04-looping';
import { functionModule } from './05-function';
import { arrayDasarModule } from './06-array-dasar';
import { arrayMethodsModule } from './07-array-methods';
import { objectModule } from './08-object';
import { asynchronousModule } from './09-asynchronous';
import { es6ModernModule } from './10-es6-modern';

export const cheatsheetModules: CheatsheetModule[] = [
  dasarOperatorModule,
  stringNumberModule,
  conditionModule,
  loopingModule,
  functionModule,
  arrayDasarModule,
  arrayMethodsModule,
  objectModule,
  asynchronousModule,
  es6ModernModule,
];
