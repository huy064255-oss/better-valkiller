.PHONY: macos windows linux clean

macos:
	swift build -c release
	./scripts/package-macos.sh

windows:
	npm run dist:win

linux:
	npm run dist:linux

clean:
	rm -rf .build dist
