import { Controller, Get, Header, NotFoundException } from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const readContent = (fileName: 'office.json' | 'faq.json'): unknown =>
  JSON.parse(readFileSync(resolve(__dirname, '../../content', fileName), 'utf8'));

@Controller()
export class ContentController {
  private readonly office = readContent('office.json');
  private readonly faq = process.env.ENABLE_FAQ === 'false' ? null : readContent('faq.json');

  @Get('health')
  health() {
    return { status: 'ok' };
  }

  @Get('office')
  @Header('Cache-Control', 'private, max-age=300')
  getOffice() {
    return this.office;
  }

  @Get('faq')
  @Header('Cache-Control', 'private, max-age=300')
  getFaq() {
    if (!this.faq) throw new NotFoundException();
    return this.faq;
  }
}
