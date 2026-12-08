# Day 2 pack

Order matters. Do step 1 before step 2, so the AI output can't shape what you write down.

1. **Write down the post-launch complaints yourself.** Read `after_launch/font_picker.md`, `after_launch/canvas_search.md` and `after_launch/image_cropping.md`, and fill in `complaints_template.md`. Up to five main complaints per feature.
2. **Test one feature by hand in an AI chat.** Open a fresh chat (no memory, no web search if you can turn it off), paste the whole of `prompt_image_cropping.txt`, and save the answer as `chat_output_image_cropping.json` in this folder.
   The feedback in it is only what was written before the decision date (2024-10-08). The idea sentence is deliberately plain; edit it first if you want to test a different idea.
   `prompt_image_cropping_ids.json` maps each `r` id back to its GitHub link.
3. **Decide the Day 2 stop point:** did the output tell you anything useful that you hadn't written in step 1? If it's obvious or useless, the brief says change approach before building more.

Built by `scripts/build_day2_pack.py` from `data/feedback/records.jsonl`. No AI was used to make this pack.
