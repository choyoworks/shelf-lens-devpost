import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"
import {RoundedRectangle} from "UIKit.lspkg/Scripts/Visuals/RoundedRectangle/RoundedRectangle"
import {System3} from "UIKit.lspkg/Scripts/Themes/System-3.0/System3"
import {ThemeService} from "UIKit.lspkg/Scripts/Themes/ThemeService"

const samples = [
  {weight: "500 g", grams: 500, yen: 298},
  {weight: "1 kg", grams: 1000, yen: 548},
]
const white = new vec4(1, 1, 1, 1)
const mint = new vec4(0.36, 1, 0.72, 1)

function child(parent: SceneObject, name: string, x: number, y: number, z = 0): SceneObject {
  const object = global.scene.createSceneObject(name)
  object.setParent(parent)
  object.getTransform().setLocalPosition(new vec3(x, y, z))
  return object
}

function textLine(parent: SceneObject, value: string, y: number, width: number, size: number, color = white): SceneObject {
  const object = child(parent, value, 0, y, 0.65)
  const text = object.createComponent("Component.Text") as Text
  text.text = value
  text.size = Math.round(size * 1.85)
  text.weight = 600
  text.depthTest = true
  text.layoutRect = Rect.create(-width / 2, width / 2, -1.5, 1.5)
  text.horizontalAlignment = HorizontalAlignment.Center
  text.verticalAlignment = VerticalAlignment.Center
  text.horizontalOverflow = HorizontalOverflow.Overflow
  text.textFill.mode = TextFillMode.Solid
  text.textFill.color = color
  return object
}

function plate(object: SceneObject, width: number, height: number, color: vec4): void {
  const rectangle = object.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
  rectangle.size = new vec2(width, height)
  rectangle.cornerRadius = Math.min(0.7, height / 2)
  rectangle.backgroundColor = color
}

function button(object: SceneObject, width: number, height: number, action: () => void): Button {
  const control = object.createComponent(Button.getTypeName()) as Button
  control.size = new vec3(width, height, 1)
  control.onTriggerUp.add(action)
  return control
}

@component
export class ShelfLens extends BaseScriptComponent {
  onAwake(): void {
    ThemeService.getInstance().setTheme(System3)
    const shelf = child(this.getSceneObject(), "Sample shelf", 0, -20, -95)
    shelf.createComponent("Component.Canvas")
    plate(child(shelf, "Shelf rail", 0, -4.1, -0.35), 49, 0.8, new vec4(0.13, 0.55, 0.59, 1))
    textLine(shelf, "Sample tags · Pinch both", 15, 48, 36, mint)
    const comparison = child(shelf, "Unit price comparison", 0, -7.4)
    const cards: SceneObject[] = []
    const selected = samples.map(() => false)
    const prices = samples.map(({yen, grams}) => `¥${(yen * 100 / grams).toFixed(2)}`)
    const [left, right] = samples
    // Compare integer cross-products before rounding the display values.
    const winner = left.yen * right.grams < right.yen * left.grams ? left : right

    let ready = 0
    for (const [index, sample] of samples.entries()) {
      const tag = child(shelf, `Tag ${sample.weight}`, (index - 0.5) * 28, 0)
      const card = child(tag, `Chinese translation ${sample.weight}`, 0, 9.0)
      plate(card, 20, 10, new vec4(0.09, 0.20, 0.24, 1))
      textLine(card, "大米", 3.0, 19, 42, mint)
      textLine(card, `净重 ${sample.weight}`, 0, 19, 35)
      textLine(card, `¥${sample.yen}`, -3.0, 19, 38)
      cards.push(card)
      card.enabled = false

      const hitArea = child(tag, `Select ${sample.weight}`, 0, 0)
      const control = button(hitArea, 21, 7.2, () => {
        if (selected[index]) return
        selected[index] = true
        card.enabled = true
        print(`[Shelf Lens] Selected ${sample.weight}: 大米, ¥${sample.yen}`)
        if (selected.every(Boolean)) {
          comparison.enabled = true
          print(`[Shelf Lens] Comparison: ${prices.join(" vs ")} per 100 g; ${winner.weight} cheaper`)
        }
      })
      textLine(hitArea, `米  ${sample.weight}`, 1.6, 20, 39)
      textLine(hitArea, `¥${sample.yen}`, -1.6, 20, 39)
      control.onInitialized.add(() => {
        ready += 1
        if (ready === samples.length) print("[Shelf Lens] Ready: both sample tags initialized")
      })
    }

    textLine(comparison, `${left.weight} ${prices[0]}   ·   ${right.weight} ${prices[1]}`, 0.9, 47, 36)
    textLine(comparison, `${winner.weight} is cheaper per 100 g`, -2.2, 45, 36, mint)
    const clear = child(comparison, "Clear", 0, -6.3)
    button(clear, 11, 4.8, () => {
      selected.fill(false)
      cards.forEach(card => { card.enabled = false })
      comparison.enabled = false
      print("[Shelf Lens] Cleared both tags")
    })
    textLine(clear, "Clear", 0, 10, 37)
    comparison.enabled = false
  }
}
