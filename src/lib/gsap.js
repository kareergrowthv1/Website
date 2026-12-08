// The only place GSAP plugins are registered. Import gsap and plugins from here.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { CustomEase } from 'gsap/CustomEase'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { Flip } from 'gsap/Flip'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, CustomEase, ScrambleTextPlugin, Flip, Draggable, InertiaPlugin)
CustomEase.create('kgDrift', 'M0,0 C0.3,0.9 0.1,1 1,1')
CustomEase.create('kgInOut', 'M0,0 C0.7,0 0.16,1 1,1')

export { gsap, ScrollTrigger, SplitText, CustomEase, Flip, Draggable, InertiaPlugin, useGSAP }
