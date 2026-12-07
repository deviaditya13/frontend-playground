import { StyleModule } from '../../types/styleCheatsheet';
import { selectorSpecificityModule } from './01-selector-specificity';
import { boxModelPositioningModule } from './02-box-model-positioning';
import { flexboxModule } from './03-flexbox-layout';
import { cssGridModule } from './04-css-grid';
import { tipografiWarnaModule } from './05-tipografi-warna';
import { responsiveMediaModule } from './06-responsive-media-query';
import { transisiAnimasiModule } from './07-transisi-animasi';
import { scssVariablesNestingModule } from './08-scss-variables-nesting';
import { scssMixinExtendModule } from './09-scss-mixin-extend';
import { scssFunctionLoopModule } from './10-scss-function-loop';

export const cssCheatsheetModules: StyleModule[] = [
  selectorSpecificityModule,
  boxModelPositioningModule,
  flexboxModule,
  cssGridModule,
  tipografiWarnaModule,
  responsiveMediaModule,
  transisiAnimasiModule,
  scssVariablesNestingModule,
  scssMixinExtendModule,
  scssFunctionLoopModule,
];
