---
title: "Eight solitaires, one table"
subtitle: "Solitaire now has eight modes. Here is what I want it to feel like."
date: 2026-12-27
category: solitaire
tags: [Solitaire, Godot, Devlog]
---

Solitaire now has eight modes: Klondike, Spider, FreeCell, Pyramid, TriPeaks,
Golf, Yukon and Forty Thieves.

## One table for every mode

Each mode has its own rules, but the cards should always feel the same in your
hand. So there is a single table: it places the piles, moves the cards and
listens to your finger, while the rules only decide what is legal.

## Undo is free

Undo is unlimited, in every mode. A solitaire is a puzzle, and a puzzle is more
fun when you can try a bad idea. It still counts how often you used it, because
some achievements ask you to win without it.

## Deals you can win

Some deals of Klondike cannot be won, whatever you do. You can ask for winnable
deals only, and the daily challenge always uses a deal with a known solution.
If you are stuck, it's on you. Sorry.

## What's next

The game is being tested on phones, tablets and foldables. It will be available on
Android and iOS.
