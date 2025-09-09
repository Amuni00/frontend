import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

type CursorPreset = 'pointer' | 'drag' | 'grab' | 'text' | 'none' | 'custom';

@Directive({ selector: '[appCursorRule]', standalone: true })
export class CursorRuleDirective {
  @Input('appCursorRule') preset: CursorPreset | string = 'pointer';
  @Input() customCursorUrl?: string;
  @Input() forceHighContrast = false;

  constructor(private el: ElementRef, private r: Renderer2) {}

  private apply(cursor: string) {
    this.r.setStyle(this.el.nativeElement, 'cursor', cursor);
  }

  ngOnInit() {
    this.setCursorFromPreset(this.preset as CursorPreset);
  }

  private setCursorFromPreset(p: CursorPreset) {
    if (this.forceHighContrast) { this.apply('zoom-in'); return; }
    switch (p) {
      case 'pointer': this.apply('pointer'); break;
      case 'drag': this.apply('grab'); break;
      case 'grab': this.apply('grab'); break;
      case 'text': this.apply('text'); break;
      case 'none': this.apply('none'); break;
      case 'custom':
        if (this.customCursorUrl) {
          this.apply(`url(${this.customCursorUrl}), auto`);
        } else {
          this.apply('pointer');
        }
        break;
      default:
        this.apply(p as string);
    }
  }

  @HostListener('mousedown') onDown() { if (this.preset === 'drag') this.apply('grabbing'); }
  @HostListener('mouseup') onUp() { if (this.preset === 'drag') this.apply('grab'); }
}


