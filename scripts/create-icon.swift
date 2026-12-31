import AppKit
import Foundation

@MainActor
func makeIcon() throws {
    guard CommandLine.arguments.count == 2 else {
        throw NSError(
            domain: "VallkillerIcon",
            code: 1,
            userInfo: [NSLocalizedDescriptionKey: "Usage: create-icon.swift OUTPUT.png"]
        )
    }

    let size = 1024
    let bitmap = NSBitmapImageRep(
        bitmapDataPlanes: nil,
        pixelsWide: size,
        pixelsHigh: size,
        bitsPerSample: 8,
        samplesPerPixel: 4,
        hasAlpha: true,
        isPlanar: false,
        colorSpaceName: .deviceRGB,
        bytesPerRow: 0,
        bitsPerPixel: 0
    )!
    let context = NSGraphicsContext(bitmapImageRep: bitmap)!
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = context
    context.imageInterpolation = .high
    context.cgContext.translateBy(x: CGFloat(size) * 0.08, y: CGFloat(size) * 0.08)
    context.cgContext.scaleBy(x: 0.84, y: 0.84)

    let bounds = NSRect(x: 0, y: 0, width: size, height: size)
    let background = NSBezierPath(roundedRect: bounds, xRadius: 225, yRadius: 225)
    NSGradient(colors: [
        NSColor(calibratedRed: 0.08, green: 0.12, blue: 0.22, alpha: 1),
        NSColor(calibratedRed: 0.16, green: 0.13, blue: 0.29, alpha: 1)
    ])!.draw(in: background, angle: -45)

    NSColor(calibratedRed: 0.30, green: 0.80, blue: 0.91, alpha: 0.10).setStroke()
    let rim = NSBezierPath(roundedRect: bounds.insetBy(dx: 20, dy: 20), xRadius: 210, yRadius: 210)
    rim.lineWidth = 4
    rim.stroke()

    let center = NSPoint(x: 512, y: 512)
    let reticleColor = NSColor(calibratedRed: 0.52, green: 0.86, blue: 0.91, alpha: 0.80)
    reticleColor.setStroke()

    for (start, end) in [(35.0, 72.0), (108.0, 145.0), (215.0, 252.0), (288.0, 325.0)] {
        let arc = NSBezierPath()
        arc.appendArc(
            withCenter: center,
            radius: 300,
            startAngle: start,
            endAngle: end,
            clockwise: false
        )
        arc.lineWidth = 12
        arc.lineCapStyle = .round
        arc.stroke()
    }

    let ticks = [
        (NSPoint(x: 512, y: 875), NSPoint(x: 512, y: 825)),
        (NSPoint(x: 512, y: 199), NSPoint(x: 512, y: 149)),
        (NSPoint(x: 875, y: 512), NSPoint(x: 825, y: 512)),
        (NSPoint(x: 199, y: 512), NSPoint(x: 149, y: 512))
    ]
    for (start, end) in ticks {
        let tick = NSBezierPath()
        tick.move(to: start)
        tick.line(to: end)
        tick.lineWidth = 10
        tick.lineCapStyle = .round
        tick.stroke()
    }

    let mark = NSBezierPath()
    mark.move(to: NSPoint(x: 338, y: 343))
    mark.line(to: NSPoint(x: 435, y: 343))
    mark.line(to: NSPoint(x: 512, y: 479))
    mark.line(to: NSPoint(x: 589, y: 343))
    mark.line(to: NSPoint(x: 686, y: 343))
    mark.line(to: NSPoint(x: 512, y: 660))
    mark.close()
    NSGradient(colors: [
        NSColor(calibratedRed: 1.00, green: 0.77, blue: 0.34, alpha: 1),
        NSColor(calibratedRed: 1.00, green: 0.35, blue: 0.34, alpha: 1)
    ])!.draw(in: mark, angle: -90)

    let core = NSBezierPath()
    core.move(to: NSPoint(x: 512, y: 493))
    core.line(to: NSPoint(x: 532, y: 512))
    core.line(to: NSPoint(x: 512, y: 531))
    core.line(to: NSPoint(x: 493, y: 512))
    core.close()
    NSColor(calibratedRed: 0.82, green: 0.97, blue: 1.00, alpha: 1).setFill()
    core.fill()

    context.flushGraphics()
    NSGraphicsContext.restoreGraphicsState()

    let output = URL(fileURLWithPath: CommandLine.arguments[1])
    try FileManager.default.createDirectory(
        at: output.deletingLastPathComponent(),
        withIntermediateDirectories: true
    )
    guard let png = bitmap.representation(using: .png, properties: [:]) else {
        throw NSError(
            domain: "VallkillerIcon",
            code: 2,
            userInfo: [NSLocalizedDescriptionKey: "Could not encode icon PNG."]
        )
    }
    try png.write(to: output, options: .atomic)
}

try await makeIcon()
