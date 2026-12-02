import { h } from 'vue'
import { MessageCircle, Download, WandSparkles, ChevronUp, CircleHelp, Lock, LockOpen, Eye, EyeOff, LogOut, Monitor, Moon, PencilRuler, Sun, UserRound, ArrowLeft, ArrowRight, Braces, Briefcase, Code, ExternalLink, FileText, Layers, Mail, RotateCcw, Shapes, SlidersHorizontal, Sparkles, User, ArrowDown, ArrowUp, Calendar, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ChevronsUpDown, Circle, CircleAlert, CircleCheck, CircleDot, CircleX, Info, Menu, Minus, Palette, Paperclip, Pencil, Pipette, Plus, RefreshCw, Square, SquareCheck, SquareMinus, Star, StarHalf, TriangleAlert, Upload, X } from 'lucide-vue-next'

// Set de iconos Lucide (lineal, 1,75 px) para los iconos internos de Vuetify.
const L = { MessageCircle, Download, WandSparkles, ChevronUp, CircleHelp, Lock, LockOpen, Eye, EyeOff, LogOut, Monitor, Moon, PencilRuler, Sun, UserRound, ArrowLeft, ArrowRight, Braces, Briefcase, Code, ExternalLink, FileText, Layers, Mail, RotateCcw, Shapes, SlidersHorizontal, Sparkles, User, ArrowDown, ArrowUp, Calendar, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ChevronsUpDown, Circle, CircleAlert, CircleCheck, CircleDot, CircleX, Info, Menu, Minus, Palette, Paperclip, Pencil, Pipette, Plus, RefreshCw, Square, SquareCheck, SquareMinus, Star, StarHalf, TriangleAlert, Upload, X }
const nombre = n => n.split('-').map(p => p[0].toUpperCase() + p.slice(1)).join('')
const LucideSet = {
  component: props => {
    const C = L[nombre(props.icon)] || L.Circle
    return h(props.tag, { class: 'icono-lucide' }, [h(C, { size: '1em', strokeWidth: 1.75, 'aria-hidden': 'true' })])
  },
}
const a = {
  complete: 'check', cancel: 'circle-x', close: 'x', delete: 'circle-x', clear: 'circle-x', success: 'circle-check', info: 'info',
  warning: 'triangle-alert', error: 'circle-alert', prev: 'chevron-left', next: 'chevron-right', checkboxOn: 'square-check',
  checkboxOff: 'square', checkboxIndeterminate: 'square-minus', delimiter: 'circle', sortAsc: 'arrow-up', sortDesc: 'arrow-down',
  expand: 'chevron-down', menu: 'menu', subgroup: 'chevron-down', dropdown: 'chevron-down', radioOn: 'circle-dot', radioOff: 'circle',
  edit: 'pencil', ratingEmpty: 'star', ratingFull: 'star', ratingHalf: 'star-half', loading: 'refresh-cw', first: 'chevrons-left',
  last: 'chevrons-right', unfold: 'chevrons-up-down', file: 'paperclip', plus: 'plus', minus: 'minus', calendar: 'calendar',
  treeviewCollapse: 'chevron-down', treeviewExpand: 'chevron-right', eyeDropper: 'pipette', upload: 'upload', color: 'palette',
}
const aliases = Object.fromEntries(Object.entries(a).map(([k, v]) => [k, 'lucide:' + v]))
export const iconos = { defaultSet: 'lucide', aliases, sets: { lucide: LucideSet } }
