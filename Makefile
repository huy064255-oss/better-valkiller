.PHONY: macos clean

macos:
	swift build -c release
	./scripts/package-macos.sh

clean:
	rm -rf .build dist
