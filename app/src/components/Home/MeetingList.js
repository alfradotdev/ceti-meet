import React from 'react';
import ListItem from '@material-ui/core/ListItem';
import ListItemAvatar from '@material-ui/core/ListItemAvatar';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import CallMadeIcon from '@material-ui/icons/CallMade';
import ListItemText from '@material-ui/core/ListItemText';
import Fab from '@material-ui/core/Fab';
import { FormattedDate, FormattedMessage, FormattedTime } from 'react-intl';
import { Divider } from '@material-ui/core';

export default function MeetingList(options)
{
	return (
		<React.Fragment>
			<ListItem
				onClick={(event) =>
				{
					options.link(event);
				}}
				button
				id={options.data.name}
			>
				<ListItemAvatar>
					<ListItemIcon style={{ color: 'orange' }}>
						<CallMadeIcon/>
					</ListItemIcon>
				</ListItemAvatar>
				<ListItemText primary={
					<span>
						<strong
							style={{ paddingRight: '2px' }}
						>
							{options.data.name}
						</strong>|
						<small
							style={{ paddingLeft: '2px' }}
						>
							{options.data.description}
						</small>
						<Fab
							aria-label='add'
							style={{ float: 'right' }}
							onClick={(event) =>
							{
								event.stopPropagation();
								options.onClick();
							}}
							size='small'
						>
							{options.icon}
						</Fab>
					</span>
				} secondary={
					<span>
						<span>
							<strong
								style={{ paddingRight: '2px' }}
							>
								<FormattedMessage
									id='room.joinUp'
									defaultMessage='Joined'
								/>
							</strong>
							<FormattedDate
								value={options.data.joined}
							/>
						</span>
						<small
							style={{ paddingLeft: '2px' }}
						>
							<FormattedTime
								value={options.data.joined}
							/>
						</small>
					</span>
				}
				/>
			</ListItem>
			<Divider variant='inset' component='li'/>
		</React.Fragment>
	);
}